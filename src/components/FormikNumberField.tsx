import type { TextFieldProps } from '@mui/material/TextField';
import { useField } from 'formik';
import {useCallback, useState, type ChangeEvent, useEffect} from 'react';
import z from 'zod';
import { TextField } from './text-field';

type FormikNumberFieldProps = Omit<
    TextFieldProps,
    'name' | 'value' | 'onChange' | 'onBlur' | 'type'
> & {
    name: string;
};

export function FormikNumberField({
    name,
    helperText,
    ...restProps
}: FormikNumberFieldProps) {
    const [field, meta, helpers] = useField(name);
    const [stringValue, setStringValue] = useState(() =>
        field.value ? `${field.value}` : ''
    );
    const error = Boolean(meta.touched && meta.error);
    const setNormalizedValue = (value: string) => {
        const normalizedValue = value.replace(/[^0-9.-]/g, '');
        setStringValue(normalizedValue);
        if (normalizedValue === '') {
            helpers.setValue(undefined);
            return;
        }
        const numberValue = z.coerce.number().safeParse(normalizedValue);
        if (numberValue.success) {
            helpers.setValue(numberValue.data);
            return;
        }
        helpers.setValue(NaN);
    }

    useEffect(() => {
        setNormalizedValue(String(field.value));
    }, [field.value]);

    const handleChange = useCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            const { value } = event.target;
            setNormalizedValue(value);
        },
        [field.onChange, helpers.setValue]
    );
    return (
        <TextField
            {...restProps}
            {...field}
            value={stringValue}
            onChange={handleChange}
            error={error}
            helperText={error ? meta.error : helperText}
        />
    );
}
