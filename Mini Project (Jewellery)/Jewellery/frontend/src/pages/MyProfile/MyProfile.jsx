import React, { useContext, useEffect, useState } from 'react';
import './MyProfile.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const MyProfile = () => {
    const { user, token, url, setUser } = useContext(StoreContext);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        street: '',
        city: '',
        state: '',
        pincode: '',
        country: '',
        phone: '',
        joinedAt: ''
    });

    useEffect(() => {
        if (user) {
            const [firstname = '', lastname = ''] = user.name?.split(' ') || [];
            setFormData({
                firstname,
                lastname,
                email: user.email || '',
                street: user.address?.street || '',
                city: user.address?.city || '',
                state: user.address?.state || '',
                pincode: user.address?.pincode || '',
                country: user.address?.country || '',
                phone: user.phone || '',
                joinedAt: new Date(user.createdAt).toLocaleDateString() || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        try {
            const updatedUser = {
                name: `${formData.firstname} ${formData.lastname}`,
                email: formData.email,
                phone: formData.phone,
                address: {
                    street: formData.street,
                    city: formData.city,
                    state: formData.state,
                    pincode: formData.pincode,
                    country: formData.country
                }
            };

            const res = await axios.put(`${url}/api/user/update`, updatedUser, {
                headers: { token }
            });

            if (res.data.success) {
                const updated = res.data.data;
                setUser(updated);

                // ✅ Manually update the form to reflect new values
                const [firstname = '', lastname = ''] = updated.name?.split(' ') || [];
                setFormData({
                    firstname,
                    lastname,
                    email: updated.email || '',
                    street: updated.address?.street || '',
                    city: updated.address?.city || '',
                    state: updated.address?.state || '',
                    pincode: updated.address?.pincode || '',
                    country: updated.address?.country || '',
                    phone: updated.phone || ''
                });

                setEditMode(false);
                toast.success("Profile updated successfully!");

            } else {
                toast.error(res.data.message || "Update failed.");
            }
        } catch (err) {
            console.error(err);
            toast.error("Something went wrong!");
        }
    };

    useEffect(() => {
        if (user) {
            const [firstname = '', lastname = ''] = user.name?.split(' ') || [];
            setFormData({
                firstname,
                lastname,
                email: user.email || '',
                street: user.address?.street || '',
                city: user.address?.city || '',
                state: user.address?.state || '',
                pincode: user.address?.pincode || '',
                country: user.address?.country || '',
                phone: user.phone || ''
            });
        }
    }, [user]); // <== this dependency is crucial


    return (
        <div className="my-profile">
            <h2>My Profile</h2>
            {!editMode ? (
                <div className="profile-info">
                    <p><strong>First Name:</strong> {formData.firstname}</p>
                    <p><strong>Last Name:</strong> {formData.lastname}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Phone:</strong> {formData.phone}</p>
                    <p><strong>Street:</strong> {formData.street}</p>
                    <p><strong>City:</strong> {formData.city}</p>
                    <p><strong>State:</strong> {formData.state}</p>
                    <p><strong>Pincode:</strong> {formData.pincode}</p>
                    <p><strong>Country:</strong> {formData.country}</p>
                    <p><strong>Joined At:</strong> {formData.joinedAt}</p>
                    <button onClick={() => setEditMode(true)}>Edit Profile</button>
                </div>
            ) : (
                <div className="profile-form">
                    <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} placeholder="First Name" />
                    <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} placeholder="Last Name" />
                    <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
                    <input type="text" name="street" value={formData.street} onChange={handleChange} placeholder="Street" />
                    <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" />
                    <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State" />
                    <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" />
                    <input type="text" name="country" value={formData.country} onChange={handleChange} placeholder="Country" />
                    <div className="edit-actions">
                        <button onClick={handleSave}>Save</button>
                        <button onClick={() => setEditMode(false)}>Cancel</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyProfile;
