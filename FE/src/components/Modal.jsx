export default function Modal({open,children}){return open?<div className="fixed inset-0 grid place-items-center bg-black/40 p-4"><div className="card max-w-lg">{children}</div></div>:null}
