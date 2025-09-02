import { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');

  const onSubmit = async (data) => {
    setServerError('');
    setSuccess('');
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'image' && value?.[0]) formData.append('image', value[0]);
      else formData.append(key, value);
    });
    try {
      const res = await fetch('/api/schools', { method: 'POST', body: formData });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Failed to create');
      setSuccess('School saved successfully');
      reset();
    } catch (e) {
      setServerError(e.message);
    }
  };

  return (
    <main>
      <h1 className="page-title">Add School</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="row two">
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Min 2 characters' } })} />
            {errors.name && <p className="error">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="email_id">Email</label>
            <input id="email_id" type="email" {...register('email_id', { required: 'Email is required', pattern: { value: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/, message: 'Invalid email' } })} />
            {errors.email_id && <p className="error">{errors.email_id.message}</p>}
          </div>
        </div>

        <div className="row two">
          <div>
            <label htmlFor="contact">Contact</label>
            <input id="contact" type="tel" inputMode="numeric" {...register('contact', { required: 'Contact is required', pattern: { value: /^\d{7,15}$/ , message: '7-15 digits' } })} />
            {errors.contact && <p className="error">{errors.contact.message}</p>}
          </div>
          <div>
            <label htmlFor="state">State</label>
            <input id="state" {...register('state', { required: 'State is required' })} />
            {errors.state && <p className="error">{errors.state.message}</p>}
          </div>
        </div>

        <div className="row two">
          <div>
            <label htmlFor="city">City</label>
            <input id="city" {...register('city', { required: 'City is required' })} />
            {errors.city && <p className="error">{errors.city.message}</p>}
          </div>
          <div>
            <label htmlFor="address">Address</label>
            <input id="address" {...register('address', { required: 'Address is required', minLength: { value: 4, message: 'Min 4 characters' } })} />
            {errors.address && <p className="error">{errors.address.message}</p>}
          </div>
        </div>

        <div className="row">
          <div>
            <label htmlFor="image">School Image</label>
            <input id="image" type="file" accept="image/*" {...register('image', { required: 'Image is required' })} />
            {errors.image && <p className="error">{errors.image.message}</p>}
          </div>
        </div>

        {serverError && <p className="error">{serverError}</p>}
        {success && <p style={{color:'#065f46'}}>{success}</p>}
        <div className="actions">
          <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save School'}</button>
        </div>
      </form>
    </main>
  );
}


