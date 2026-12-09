export default function FormInput({label,error,...p}){return <label className="label">{label}<input className="input" {...p}/>{error&&<small className="text-red-600">{error.message}</small>}</label>}
