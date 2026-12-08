
import { useState, useEffect } from "react";

function UserForm({ onSubmit, onCancel, initialData }) {
    const initialFormData = {
        name: "",
        username: "",
        email: "",
        phone: "",
        address: {
            street: "",
            city: "",
            zipcode: ""
        },
        department: "",
        team: "",
        role: ""
    };

    const [formData, setFormData] = useState( initialData || initialFormData);

    useEffect(() => {
        setFormData(initialData || initialFormData);
    }, [initialData]);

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

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            await onSubmit(formData);
            if(!initialData) setFormData(initialFormData);
        } catch (err) {
            console.log(err.message);
        }
    };

    return (
        <form className="user-form" onSubmit={handleSubmit}>

            <h2>{initialData ? "Update Employee" : "Create New Employee"}</h2>

            {/* Personal Information */}
            <fieldset>
                <legend>Personal Information</legend>

                <label>Name</label>
                <input name="name" value={formData.name} onChange={handleChange} required />

                <label>Username</label>
                <input name="username" value={formData.username} onChange={handleChange} required />
            </fieldset>

            {/* Address */}
            <fieldset>
                <legend>Contact & Address</legend>

                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />

                <label>Phone</label>
                <input name="phone" value={formData.phone} onChange={handleChange} />

                <label>Street</label>
                <input name="address.street" value={formData.address.street} onChange={handleChange} />

                <label>City</label>
                <input name="address.city" value={formData.address.city} onChange={handleChange} />

                <label>Zipcode</label>
                <input name="address.zipcode" value={formData.address.zipcode} onChange={handleChange} />
            </fieldset>

            {/* Company */}
            <fieldset>
                <legend>Work Information</legend>

                <label>Department</label>
                <input name="department" value={formData.department} onChange={handleChange} />

                <label>Team</label>
                <input name="team" value={formData.team} onChange={handleChange} />

                <label>Role</label>
                <input name="role" value={formData.role} onChange={handleChange} />
            </fieldset>

            <div className="form-actions">
                <button type="submit">{initialData ? "Update Employee" : "Create Employee"}</button>

                <button type="button" onClick={onCancel} >
                    Cancel
                </button>
            </div>

        </form>
    );
}

export default UserForm;
