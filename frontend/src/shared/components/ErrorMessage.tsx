import './ErrorMessage.css';

interface ErrorMessageProps {
    message: string
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
    return (
        <div className="error-container">
            <div className='message'>
                {message.split('\n').map((e, i) => (
                <p key={i}>* {e}</p>
            ))}
            </div>
        </div>
    )
}