import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import api from '../services/api';
import { useShop } from '../context/ShopContext';
export default function Auth({register=false}) {
 const [form,setForm]=useState({name:'',email:'',password:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const {login}=useShop(),nav=useNavigate();
 const submit=async e=>{e.preventDefault();setBusy(true);setError('');try{const {data}=await api.post(`/auth/${register?'register':'login'}`,form);login(data);nav('/');}catch(e){setError(e.response?.data?.message||'Unable to sign in.')}finally{setBusy(false)}};
 return <main className="auth-page"><div className="auth-card"><div className="auth-icon"><Sparkles size={24}/></div><div className="eyebrow">WELCOME TO SHOPSMART</div><h1>{register?'Create your account':'Good to see you again.'}</h1><p>{register?'Join us and make your next discovery.':'Sign in to continue your shopping journey.'}</p><form onSubmit={submit}>{register&&<label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>}<label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>{error&&<p className="error-msg">{error}</p>}<button className="btn btn-primary full-btn" disabled={busy}>{busy?'Please wait…':register?'Create account':'Sign in'}</button></form><div className="auth-switch">{register?'Already have an account?':'New to ShopSmart?'} <Link to={register?'/login':'/register'}>{register?'Sign in':'Create an account'}</Link></div></div></main>;
}
