import {type ChangeEvent, useEffect, useState} from 'react';
import { Formik, Form } from 'formik';
import Button from '@mui/material/Button';
import Box from "@mui/material/Box";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import { styled } from '@mui/material/styles';
import { z } from 'zod';
import { toFormikValidate } from 'zod-formik-adapter';
import { FormikTextField } from './components/FormikTextField';
import { FormikNumberField } from './components/FormikNumberField';

const Page = styled('main')({
    'maxWidth': 440,
    'margin': '5rem auto',
    'padding': '2rem',
    'background': 'white',
    'borderRadius': '12px',
    '@media (max-width: 520px)': { margin: '1rem', padding: '1.5rem' },
});

const Title = styled('h1')({ margin: 0 });

const StyledForm = styled(Form)({
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
});

const Result = styled('section')({
    marginTop: '2rem',
    overflowWrap: 'anywhere',
});

enum ESources {
    SOURCE = 'source',
    EXAMPLE = 'example',
    EXAMPLE2 = 'example2',
}

const schema = z.object({
    text: z.string().trim().min(1),
    number: z.number().min(0),
});

const catchMapper = <T,>(ctx: z.core.$ZodCatchCtx) => ctx.value as T ?? undefined

const schemaMapper = schema.extend({
    text: schema.shape.text.optional().catch(catchMapper<string>),
    number: schema.shape.number.optional().catch(catchMapper<number>),

}).transform((data) => ({
    text: data.text,
    number: data.number,
}));

type Values = { text?: string; number?: number };
const values: Values = { number: -1 };
const values2: Values = { text: "  Пример  ", number: -1 };

export default function App() {
    const [submitted, setSubmitted] = useState<Values | null>(null);
    const [sources, setSources] = useState<ESources>(ESources.EXAMPLE);
    const [initialValues, setInitialValues] = useState<Values>(schemaMapper.parse(values));

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSources(e.target.value as ESources);
    }

    useEffect(() => {
        if (sources === ESources.SOURCE) setInitialValues(schema.parse(values))
        if (sources === ESources.EXAMPLE) setInitialValues(schemaMapper.parse(values))
        if (sources === ESources.EXAMPLE2) setInitialValues(schemaMapper.parse(values2))
    }, [sources]);

    useEffect(() => {
        setSubmitted(null)
        console.log(initialValues)
    }, [initialValues])

    return (
        <Page>
            <Box component="div" sx={{ padding: '0', marginBottom: '22px' }}>
                <Title>Пример формы</Title>
                <RadioGroup row aria-labelledby='radio-label' name="row-radio-buttons-group" value={sources} onChange={handleChange}>
                    <FormControlLabel value={ESources.SOURCE}  control={<Radio />} label="Исходник" />
                    <FormControlLabel value={ESources.EXAMPLE} control={<Radio />} label="Пример 1" />
                    <FormControlLabel value={ESources.EXAMPLE2} control={<Radio />} label="Пример 2" />
                </RadioGroup>
            </Box>
            <p>Введите текст и число.</p>
            <Formik
                initialValues={initialValues}
                validate={toFormikValidate(schema)}
                onSubmit={(values) => setSubmitted(values)}
                enableReinitialize
            >
                <StyledForm noValidate>
                    <FormikTextField name='text' label='Текст' fullWidth />
                    <FormikNumberField name='number' label='Число' fullWidth />
                    <Button type='submit' variant='contained'>
                        Отправить
                    </Button>
                </StyledForm>
            </Formik>
            {submitted && (
                <Result aria-label='Отправленные данные'>
                    <h2>Отправленные данные</h2>
                    <p>
                        Текст: <strong>{submitted.text}</strong>
                    </p>
                    <p>
                        Число: <strong>{submitted.number}</strong>
                    </p>
                </Result>
            )}
        </Page>
    );
}
