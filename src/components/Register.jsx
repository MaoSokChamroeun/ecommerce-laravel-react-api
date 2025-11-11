
import Layout from './common/Layout';
import { useForm } from 'react-hook-form';
import { apiUrl ,adminToken } from './common/http';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Register = () => {

    const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

const onSubmit = async (data) => {
  try {
    const response = await fetch(`${apiUrl}/register`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`
        
    },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log(result);

    if (result.status === 200) {
      toast.success(result.message);
      navigate('/account/login');
    } else if (result.errors) {
      Object.keys(result.errors).forEach((field) => {
        setError(field, { type: 'manual', message: result.errors[field][0] });
      });
    } else {
      toast.error(result.message || 'Registration failed');
    }
  } catch (error) {
    console.error('Fetch error:', error);
    toast.error('Something went wrong. Please try again.');
  }
};

  return (
    
      <Layout>
        <div className="container d-flex justify-content-center py-4">
            <form onSubmit={handleSubmit(onSubmit)}>
            <div className="card shadow border-0 login">
                <div className="card-body p-4">
                    <h3 className='border-bottom pb-2 mb-2'>Regiter</h3>
                      <div className="mb-3">
                        <label htmlFor="" className='form-label'>Name</label>
                        <input 
                           {
                                ...register('name',{
                                        required: "The Name field is required"})
                                } 
                        type="text" className={`form-control ${errors.name && 'is-invalid'}`} placeholder='Name'
                        />
                        {
                           errors.name && <p className='invalid-feedback '>{errors.name?.message}</p> 
                        } 
                    </div>
                    <div className="mb-3">
                        <label htmlFor="" className='form-label'>Email</label>
                        <input 
                           {
                                ...register('email',{
                                        required: "The email field is required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address"
                                        } 
                                    })
                                } 
                        type="text" className={`form-control ${errors.email && 'is-invalid'}`} placeholder='Email'
                        />
                        {
                           errors.email && <p className='invalid-feedback '>{errors.email?.message}</p> 
                        } 
                    </div>

                    <div className="mb-3">
                        <label htmlFor="" className='form-label'>Password</label>
                        <input
                                {
                        ...register('password',{
                            required: "The password field is required",
                            
                        })
                    } 
                        type="password" className={`form-control ${errors.password && 'is-invalid'}`} placeholder='Password' />
                        {
                           errors.password && <p className='invalid-feedback '>{errors.password?.message}</p> 
                        } 
                    </div>

                    <button className='btn btn-secondary w-100'>Register</button>

                    <div className="d-flex justify-content-center mt-2">
                        Already have account ? &nbsp; <Link to='/account/login'>Login</Link>
                    </div>
                </div>
            </div>
            </form>
        </div>
      </Layout>
    
  )
}

export default Register
