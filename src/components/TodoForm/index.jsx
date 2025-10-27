import './todo-form.css'
import { Submit } from "../Submit";
import { TextInput } from "../TextInput";

export function TodoForm({onSubmit, defaultValue}) {
    return (
        <form className="todo-form" action={onSubmit}>
            <TextInput 
                className='text-input'
                placeholder="Digite o item que deseja adicionar"
                name="description" 
                required
                defaultValue={defaultValue}/>
            <Submit>Salvar Item</Submit>
        </form>
    )
}