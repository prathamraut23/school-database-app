import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

export default function EditSchool() {
  const router = useRouter();
  const { id } = router.query;
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [serverError, setServerError] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const res = await fetch(`/api/schools?id=${id}`);
        const body = await res.json();
        if (!res.ok) throw new Error(body.error || 'Failed to load');
        const s = body.school;
        reset({
          name: s.name || '',
          email_id: s.email_id || '',
          contact: s.contact || '',
          state: s.state || '',
          city: s.city || '',
          address: s.address || '',
        });
        setLoaded(true);
      } catch (e) {
        setServerError(e.message);
      }
    })();
  }, [id, reset]);

  const onSubmit = async (data) => {
    setServerError('');
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'image' && value?.[0]) formData.append('image', value[0]);
      else formData.append(key, value);
    });
    try {
      const res = await fetch(`/api/schools?id=${id}`, { method: 'PUT', body: formData });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Update failed');
      router.push('/showSchools');
    } catch (e) {
      setServerError(e.message);
    }
  };

  if (!loaded && !serverError) return <main><p>Loading…</p></main>;

  return (
    <main>
      <h1 className="page-title">Edit School</h1>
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
            <label htmlFor="image">Replace Image (optional)</label>
            <input id="image" type="file" accept="image/*" {...register('image')} />
          </div>
        </div>

        {serverError && <p className="error">{serverError}</p>}
        <div className="actions">
          <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save Changes'}</button>
        </div>
      </form>
    </main>
  );
}


