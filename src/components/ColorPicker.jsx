import { COLOR_PALETTE } from '../constants/colors';

export default function ColorPicker({ selectedColor, onColorSelect }) {
    return (
        <div className="color-picker">
            <label className="label">Choose Color</label>
            <div className="color-grid">
                {COLOR_PALETTE.map((color) => (
                    <button
                        key={color.value}
                        type="button"
                        className={`color-swatch ${selectedColor === color.value ? 'selected' : ''}`}
                        style={{ backgroundColor: color.value }}
                        onClick={() => onColorSelect(color.value)}
                        title={color.name}
                    />
                ))}
            </div>
        </div>
    );
}
