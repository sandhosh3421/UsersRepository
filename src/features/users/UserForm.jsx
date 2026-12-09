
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
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setFormData(initialData || initialFormData);
        setErrors({});
    }, [initialData]);

    const validateForm = () => {

        const validationErrors = {};

        if (!formData.name.trim()) {
            validationErrors.name = "Name is required";
        } else if (formData.name.trim().length < 3) {
            validationErrors.name = "Name must contain at least 3 characters";
        }

        if (!formData.username.trim()) validationErrors.username = "Username is required";
        else if (formData.username.trim().length < 3) validationErrors.username = "Username must contain at least 3 characters";

        if (!formData.email.trim()) validationErrors.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) validationErrors.email = "Enter a valid email address";

        if(!formData.phone.trim()) validationErrors.phone = "Phone is required";
        else if (!/^\d{10}$/.test(formData.phone)) validationErrors.phone = "Phone must contain exactly 10 digits";

        if (!formData.address.street.trim()) validationErrors.street = "Street is required";

        if (!formData.address.city.trim()) validationErrors.city = "City is required";

        if(!formData.address.zipcode.trim()) validationErrors.zipcode = "Zipcode is required";
        else if (!/^\d{6}$/.test(formData.address.zipcode)) validationErrors.zipcode = "Zipcode must contain exactly 6 digits";

        if (!formData.department.trim()) validationErrors.department = "Department is required";

        if (!formData.team.trim()) validationErrors.team = "Team is required";

        if (!formData.role.trim()) validationErrors.role = "Role is required";

        return validationErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const fields = name.split(".");
        const errorKey = fields[fields.length-1];

        setErrors(prev => ({
            ...prev,
            [errorKey] : ""
        }))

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

        const validationErrors = validateForm();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        try {
            await onSubmit(formData);

            if (!initialData) {
                setFormData(initialFormData);
                setErrors({});
            }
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
                <input name="name" value={formData.name} onChange={handleChange} />
                {errors.name && <p className="error-message">{errors.name}</p>}

                <label>Username</label>
                <input name="username" value={formData.username} onChange={handleChange} />
                {errors.username && <p className="error-message">{errors.username}</p>}
            </fieldset>

            {/* Address */}
            <fieldset>
                <legend>Contact & Address</legend>

                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
                {errors.email && <p className="error-message">{errors.email}</p>}

                <label>Phone</label>
                <input type="text" inputMode="numeric" name="phone" value={formData.phone} 
                onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0,10);
                    handleChange({
                        target: {
                            name: "phone",
                            value: value
                        }
                    });
                }} />
                {errors.phone && <p className="error-message">{errors.phone}</p>}

                <label>Street</label>
                <input name="address.street" value={formData.address.street} onChange={handleChange} />
                {errors.street && <p className="error-message">{errors.street}</p>}

                <label>City</label>
                <input name="address.city" value={formData.address.city} onChange={handleChange} />
                {errors.city && <p className="error-message">{errors.city}</p>}

                <label>Zipcode</label>
                <input type="text" inputMode="numeric" name="address.zipcode" value={formData.address.zipcode}
                onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0,6);
                    handleChange({
                        target: {
                            name: "address.zipcode",
                            value: value
                        }
                    })
                }} />
                {errors.zipcode && <p className="error-message">{errors.zipcode}</p>}
            </fieldset>

            {/* Company */}
            <fieldset>
                <legend>Work Information</legend>

                <label>Department</label>
                <input name="department" value={formData.department} onChange={handleChange} />
                {errors.department && <p className="error-message">{errors.department}</p>}

                <label>Team</label>
                <input name="team" value={formData.team} onChange={handleChange} />
                {errors.team && <p className="error-message">{errors.team}</p>}

                <label>Role</label>
                <input name="role" value={formData.role} onChange={handleChange} />
                {errors.role && <p className="error-message">{errors.role}</p>}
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
