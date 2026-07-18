import {useState} from 'react'
import {useContext} from 'react'
import {AuthContext} from '../context/AuthContext'
import {signIn} from '../services/authService'
import {useNavigate,Navigate} from 'react-router-dom'
import "./Login.css"

const Login=()=>{
    const {login,isAuthenticated}=useContext(AuthContext);

    if(isAuthenticated){
        return <Navigate to="/"/>;
    }

    const navigate=useNavigate();
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    const [loading,setLoading]=useState(false);

    const handleSubmit=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError('');

        try{
            const response=await signIn(email,password);

            if(response.success){
                login(response.data.token,response.data.user);
                navigate('/');
            }
            else{
                setError(response.message);
            }
        }
        catch(error){
            setError('An error occurred. Please try again.');
        }
        finally{
            setLoading(false);
        }
    }

    return(
        <div className="login-page">
            <div className="login-card">
                <div className="login-logo">🍽️</div>

                <h1 className="login-title">Party Menu</h1>

                <p className="login-subtitle">
                    Sign in to explore our delicious menu
                </p>

                {error && <p className="login-error">{error}</p>}

                <form className="login-form" onSubmit={handleSubmit}>
                    <label>Email</label>
                    <input id="email" type="email" placeholder="admin@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} required/>

                    <label>Password</label>
                    <input id="password" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>

                    <button className="login-btn" type="submit" disabled={loading}>
                        {loading?"Signing In...":"Sign In"}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login;