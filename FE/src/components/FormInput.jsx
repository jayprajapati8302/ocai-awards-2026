import {forwardRef} from 'react';
export default forwardRef(function FormInput({label,error,...p},ref){return <label className="label">{label}<input className="input" ref={ref} {...p}/>{error&&<small className="text-red-600">{error.message}</small>}</label>});
