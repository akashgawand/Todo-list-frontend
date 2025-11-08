import { useState, useEffect } from 'react';
import ColorPicker from './ColorPicker';
import { COLOR_PALETTE } from '../constants/colors';

export default function ListForm({ list, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        color: COLOR_PALETTE[0].value
    });

    useEffect(() => {
        if (list) {
            setFormData({
                title: list.title,
                description: list.description || '',
                color: list.color
            });
        }
    }, [list]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>{list ? 'Edit List' : 'Create New List'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title *</label>
                        <input
                            type="text"
                            id="title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            placeholder="Enter list title"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Enter description (optional)"
                            rows="3"
                        />
                    </div>

                    <ColorPicker
                        selectedColor={formData.color}
                        onColorSelect={(color) => setFormData({ ...formData, color })}
                    />

                    <div className="form-actions">
                        <button type="button" onClick={onCancel} className="btn-secondary">
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            {list ? 'Update' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
