// SuccessBox.jsx — success confirmation after a demo form.
import { Link } from 'react-router-dom';
export default function SuccessBox({ title, text, linkTo, linkLabel }) {
  return (<div className="py-10 text-center">
    <p className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">✓</p>
    <h2 className="mt-5 text-2xl font-extrabold">{title}</h2>
    <p className="mx-auto mt-2 max-w-md text-gray-500">{text}</p>
    {linkTo && <Link to={linkTo} className="btn mt-6">{linkLabel}</Link>}
  </div>);
}
