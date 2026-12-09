import {forwardRef} from 'react';
export default forwardRef(function FormSelect({label,error,children,...p},ref){return <label className="label">{label}<select className="input" ref={ref} {...p}>{children}</select>{error&&<small className="text-red-600">{error.message}</small>}</label>});
