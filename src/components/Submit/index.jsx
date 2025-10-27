import './submit.css'

export function Submit({props, children}) {
    return (
        <button className="submit-button" {...props}>
            {children}
        </button>

    )
}