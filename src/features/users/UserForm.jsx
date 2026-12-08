
import { useState } from "react";

function UserForm({ onSubmit, onCancel }) {
    const initialFormData = {
        name: "",
        username: "",
        email: "",
        address: {
            street: "",
            suite: "",
            city: "",
            zipcode: "",
            geo: {
                lat: "",
                lng: ""
            }
        },
        phone: "",
        website: "",
        company: {
            name: "",
            catchPhrase: "",
            bs: ""
        }
    };

    const [formData, setFormData] = useState(initialFormData);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const fields = name.split(".");

        setFormData(prev => {
            const updated = { ...prev };
            let current = updated;
            let previous = prev;

            for (let i = 0; i < fields.length - 1; i++) {
                current[fields[i]] = { ...previous[fields[i]] };
                current = current[fields[i]];
                previous = previous[fields[i]];
            }

            current[fields[fields.length - 1]] = value;

            return updated;
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        try{
            onSubmit(formData);
            setFormData(initialFormData);
        } catch (err) {
            console.log(err.message);
        }
    };

    return (
        <form className="user-form" onSubmit={handleSubmit}>

            <h2>Create New User</h2>

            {/* Personal Information */}
            <fieldset>
                <legend>Personal Information</legend>

                <label>Name</label>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label>Username</label>
                <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Phone</label>
                <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                />

                <label>Website</label>
                <input
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                />
            </fieldset>

            {/* Address */}
            <fieldset>
                <legend>Address</legend>

                <label>Street</label>
                <input
                    name="address.street"
                    value={formData.address.street}
                    onChange={handleChange}
                />

                <label>Suite</label>
                <input
                    name="address.suite"
                    value={formData.address.suite}
                    onChange={handleChange}
                />

                <label>City</label>
                <input
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleChange}
                />

                <label>Zipcode</label>
                <input
                    name="address.zipcode"
                    value={formData.address.zipcode}
                    onChange={handleChange}
                />

                <label>Latitude</label>
                <input
                    type="number"
                    step="any"
                    name="address.geo.lat"
                    value={formData.address.geo.lat}
                    onChange={handleChange}
                />

                <label>Longitude</label>
                <input
                    type="number"
                    step="any"
                    name="address.geo.lng"
                    value={formData.address.geo.lng}
                    onChange={handleChange}
                />
            </fieldset>

            {/* Company */}
            <fieldset>
                <legend>Company Information</legend>

                <label>Company Name</label>
                <input
                    name="company.name"
                    value={formData.company.name}
                    onChange={handleChange}
                />

                <label>Catchphrase</label>
                <input
                    name="company.catchPhrase"
                    value={formData.company.catchPhrase}
                    onChange={handleChange}
                />

                <label>Business Description</label>
                <input
                    name="company.bs"
                    value={formData.company.bs}
                    onChange={handleChange}
                />
            </fieldset>

            <div className="form-actions">
                <button type="submit">Create User</button>

                <button
                    type="button"
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>

        </form>
    );
}

export default UserForm;
