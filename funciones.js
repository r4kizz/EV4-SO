const { Button, Container, Form, Row, Col, Card, Alert, Table, Stack} = ReactBootstrap;

const STORAGE_KEY = 'veterinariaRegistros';

const initialForm = {
    nombreMascota: '',
    edad: '',
    raza: '',
    peso: '',
    motivo: '',
    nombreDueno: ''
};

function PetForm({ formData, onChange, onSubmit, editingId, onCancel, message }) {
    return React.createElement(Card, { className: 'pet-card mb-4 h-100' },
        React.createElement(Card.Body, null,
            React.createElement(Card.Title, null, editingId ? 'Editar registro de mascota' : 'Registrar nueva mascota'),
            React.createElement(Card.Text, null, 'Ingrese los datos de la mascota para registrarla'),
            React.createElement(Form, { onSubmit },
                React.createElement(Row, { className: 'align-items-end' },
                    React.createElement(Col, { md: 6 },
                        React.createElement(Form.Group, { className: 'mb-0', controlId: 'nombreMascota' },
                            React.createElement(Form.Label, null, 'Nombre de la mascota'),
                            React.createElement(Form.Control, {
                                type: 'text',
                                name: 'nombreMascota',
                                value: formData.nombreMascota,
                                onChange,
                                placeholder: 'Ej: Max',
                                required: true
                            })
                        )
                    ),
                    React.createElement(Col, { md: 6 },
                        React.createElement(Form.Group, { className: 'mb-0', controlId: 'nombreDueno' },
                            React.createElement(Form.Label, null, 'Nombre del dueño'),
                            React.createElement(Form.Control, {
                                type: 'text',
                                name: 'nombreDueno',
                                value: formData.nombreDueno,
                                onChange,
                                placeholder: 'Ej: jose garcia',
                                required: true
                            })
                        )
                    )
                ),
                React.createElement(Row, null,
                    React.createElement(Col, { md: 4 },
                        React.createElement(Form.Group, { className: 'mb-3', controlId: 'edad' },
                            React.createElement(Form.Label, null, 'Edad'),
                            React.createElement(Form.Control, {
                                type: 'text',
                                name: 'edad',
                                value: formData.edad,
                                onChange,
                                placeholder: 'Ej: 4 años',
                                required: true
                            })
                        )
                    ),
                    React.createElement(Col, { md: 4 },
                        React.createElement(Form.Group, { className: 'mb-3', controlId: 'raza' },
                            React.createElement(Form.Label, null, 'Raza'),
                            React.createElement(Form.Control, {
                                type: 'text',
                                name: 'raza',
                                value: formData.raza,
                                onChange,
                                placeholder: 'Ej: chihuaha',
                                required: true
                            })
                        )
                    ),
                    React.createElement(Col, { md: 4 },
                        React.createElement(Form.Group, { className: 'mb-3', controlId: 'peso' },
                            React.createElement(Form.Label, null, 'Peso'),
                            React.createElement(Form.Control, {
                                type: 'text',
                                name: 'peso',
                                value: formData.peso,
                                onChange,
                                placeholder: 'Ej: 12 kg',
                                required: true
                            })
                        )
                    )
                ),
                React.createElement(Form.Group, { className: 'mb-3', controlId: 'motivo' },
                    React.createElement(Form.Label, null, 'Motivo de la consulta'),
                    React.createElement(Form.Control, {
                        as: 'textarea',
                        name: 'motivo',
                        value: formData.motivo,
                        onChange,
                        rows: 3,
                        placeholder: 'describa el motivo de la visita',
                        required: true
                    })
                ),
                React.createElement(Stack, { direction: 'horizontal', gap: 2 },
                    React.createElement(Button, { variant: 'success', type: 'submit', className: 'me-auto' },
                        React.createElement('i', { className: editingId ? 'bi bi-save me-2' : 'bi bi-plus-circle me-2' }),
                        editingId ? 'Guardar cambios' : 'Ingresar mascota'
                    ),
                    editingId && React.createElement(Button, { variant: 'secondary', type: 'button', onClick: onCancel },
                        React.createElement('i', { className: 'bi bi-x-circle me-2' }),
                        'Cancelar'
                    )
                ),
                message && React.createElement(Alert, { variant: 'info', className: 'mt-3' }, message)
            )
        )
    );
}

function PetRow({ record, onEdit, onDelete }) {
    return React.createElement('tr', null,
        React.createElement('td', null, record.nombreMascota),
        React.createElement('td', null, record.edad),
        React.createElement('td', null, record.raza),
        React.createElement('td', null, record.peso),
        React.createElement('td', null, record.motivo),
        React.createElement('td', null, record.nombreDueno),
        React.createElement('td', null,
            React.createElement(Button, { variant: 'outline-primary', size: 'sm', className: 'me-2', onClick: () => onEdit(record.id) },
                React.createElement('i', { className: 'bi bi-pencil-fill me-1' }),
                'Editar'
            ),
            React.createElement(Button, { variant: 'outline-danger', size: 'sm', onClick: () => onDelete(record.id) },
                React.createElement('i', { className: 'bi bi-trash-fill me-1' }),
                'Eliminar'
            )
        )
    );
}

function PetTable({ records, onEdit, onDelete }) {
    return React.createElement(Card, { className: 'pet-card h-100' },
        React.createElement(Card.Body, null,
            React.createElement(Card.Title, null, 'Tabla de registros'),
            React.createElement(Table, { striped: true, bordered: true, hover: true, responsive: true, className: 'mb-0' },
                React.createElement('thead', null,
                    React.createElement('tr', null,
                        React.createElement('th', null, 'Mascota'),
                        React.createElement('th', null, 'Edad'),
                        React.createElement('th', null, 'Raza'),
                        React.createElement('th', null, 'Peso'),
                        React.createElement('th', null, 'Motivo'),
                        React.createElement('th', null, 'Dueño'),
                        React.createElement('th', null, 'Acciones')
                    )
                ),
                React.createElement('tbody', null,
                    records.length === 0 ?
                        React.createElement('tr', null,
                            React.createElement('td', { colSpan: 7, className: 'text-center py-4' }, 'No hay registros aún. Agrega una mascota en el formulario.')
                        ) :
                        records.map(record => React.createElement(PetRow, { key: record.id, record: record, onEdit: onEdit, onDelete: onDelete }))
                )
            )
        )
    );
}

function App() {
    const [records, setRecords] = React.useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    const [formData, setFormData] = React.useState(initialForm);
    const [editingId, setEditingId] = React.useState(null);
    const [message, setMessage] = React.useState('');

    React.useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    }, [records]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    };

    const resetForm = () => {
        setFormData(initialForm);
        setEditingId(null);
        setMessage('');
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (editingId) {
            setRecords(records.map(record => record.id === editingId ? { ...record, ...formData } : record));
            setMessage('Registro actualizado correctamente.');
        } else {
            setRecords([...records, { ...formData, id: Date.now() }]);
            setMessage('Registro agregado correctamente.');
        }
        resetForm();
        setTimeout(() => setMessage(''), 4000);
    };

    const handleEdit = (id) => {
        const record = records.find(item => item.id === id);
        if (!record) return;
        setFormData(record);
        setEditingId(id);
        setMessage('Edita los datos y guarda el registro.');
    };

    const handleDelete = (id) => {
        setRecords(records.filter(record => record.id !== id));
        if (editingId === id) {
            resetForm();
        }
    };

    return React.createElement(Container, { className: 'py-5 app-container' },
        React.createElement(Row, { className: 'justify-content-center' },
            React.createElement(Col, { md: 10 },
                React.createElement('h1', { className: 'app-title mb-4 text-center' }, 'Veterinaria MJ'),
                React.createElement(Row, null,
                    React.createElement(Col, { md: 5, className: 'mb-4 d-flex' },
                        React.createElement(PetForm, {
                            formData: formData,
                            onChange: handleChange,
                            onSubmit: handleSubmit,
                            editingId: editingId,
                            onCancel: resetForm,
                            message: message
                        })
                    ),
                    React.createElement(Col, { md: 7, className: 'd-flex' },
                        React.createElement(PetTable, { records: records, onEdit: handleEdit, onDelete: handleDelete })
                    )
                )
            )
        )
    );
}

const rootElement = document.getElementById('root');
ReactDOM.createRoot(rootElement).render(React.createElement(App));
