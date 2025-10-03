import { useState } from 'react';
import trainingRecordStyle from './TrainingRecord.module.css';

export function TrainingRecord() {
    const [form, setForm] = useState(
        []
    );

    form.sort((a, b) => b[0] - a[0]);

    function dateConverter(date) {
        let convertedDate = String(date);
        convertedDate = convertedDate.slice(6) + '.' + convertedDate.slice(4, 6) + '.' + convertedDate.slice(0, 4);
        return convertedDate;
    };

    function handleSubmit(e) {
        e.preventDefault();
        let date = e.target.elements.dateInput.value;
        let distation = e.target.elements.distationInput.value;
        if (date === '' || distation === '' || isNaN(distation)) {
            alert('Данные введены неверно');
        } else {

            date = Number(date.replaceAll('-', ''));
            distation = Number(distation);
            if (form.flat().includes(date)) {
                for (let item of form) {
                    if (item[0] === date) {
                        item[1] += distation;
                    };
                };
                setForm([...form]);
            }
            else {
                setForm([...form, [date, distation]]);
            };
            e.target.elements.dateInput.value = '';
            e.target.elements.distationInput.value = '';
        }

    }

    function handleDelete(indexToDelete) {
        setForm(form.filter((_, index) => index !== indexToDelete));
    };

    let rowsTable = form.map((item, index) => {
        return (<tr key={index}>
            <td>
                {dateConverter(item[0])}
            </td>
            <td>
                {item[1]}
            </td>
            <td>
                <button>Редактировать</button><button onClick={() => handleDelete(index)}>Удалить</button>
            </td>
        </tr>)
    });

    return (
        <>
            <form className={trainingRecordStyle.form_record} onSubmit={handleSubmit}>
                <div className={trainingRecordStyle.form_record_input}>
                    <label htmlFor="dateInput">Дата (ДД.ММ.ГГ)</label>
                    <input name='dateInput' type='date' />
                </div>
                <div className={trainingRecordStyle.form_record_input}>
                    <label htmlFor="distationInput">Пройдено, км </label>
                    <input name='distationInput' />
                </div>
                <button type='submit'>OK</button>
            </form>
            <table className={trainingRecordStyle.table_records}>
                <thead>
                    <tr>
                        <th className={trainingRecordStyle.th_table}>Дата(ДД.ММ.ГГГГ)</th>
                        <th className={trainingRecordStyle.th_table}>Пройдено, км</th>
                        <th className={trainingRecordStyle.th_table}>Действие</th>
                    </tr>
                </thead>
                <tbody className={trainingRecordStyle.table_records_body}>
                    {rowsTable}
                </tbody>
            </table>
        </>
    )
}