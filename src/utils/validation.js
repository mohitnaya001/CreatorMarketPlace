export const required=(v,label)=>!String(v||'').trim()?`${label} is required.`:'';
export const emailError=v=>!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v||'')?'Please enter a valid email address.':'';
export const minLength=(v,n,label)=>String(v||'').trim().length<n?`${label} must be at least ${n} characters.`:'';
export const positive=(v,label)=>!(Number(v)>0)?`${label} must be greater than 0.`:'';
export const hasErrors=e=>Object.values(e).some(Boolean);
export const formatINR=n=>'₹'+Number(n).toLocaleString('en-IN');
