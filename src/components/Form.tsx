import { categories } from "../date/categoryDate";
import { useState } from "react";
import type { IActivity } from "../interfaces/ICategory";

export default function Form() {

  const[activity, setActivity] = useState<IActivity>({
    category: 1,
    name: '',
    calory: 0

  });

  const handleChange = (e:React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>) =>{
    // Verificar si el campo es numérico, por el input lo cambia a string, entonces lo convertimos a number
    const isNumber = ['calory','category'].includes(e.target.id);
    setActivity({
       ...activity,
    [e.target.id]: isNumber ? Number(e.target.value) : e.target.value
    })
  }

  // Validar que el nombre no esté vacío y las calorías sean mayores a 0
  const isValidActivity =() =>{

    const {name, calory} = activity 
    return name.trim() !== '' && calory > 0 

    }
  return (
    <>
      <form className="space-y-5 bg-white shadow p-10 rounded-lg">
        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="category">Categoria:</label>
          <select
            className="border border-slate-300 p-2 rounded-1g w-full bg-white"
            id="category" 
            value={activity.category}
            onChange={handleChange}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="name" className="font-bold">
            Actividad:
          </label>
          <input
            type="text"
            id="name"
            value={activity.name}
            onChange={handleChange}
            className="border border-slate-300 p-2 rounded-1g "
            placeholder="Comidas"
          />
        </div>

        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="calory" className="font-bold">
            Calorias:
          </label>
          <input
            type="number"
            value={activity.calory}
            onChange={handleChange}
            id="calory"
            className="border border-slate-300 p-2 rounded-1g "
            placeholder="Comidas"
          />
        </div>

        <input
          type="submit"
          value="Guardar comida o ejercicio"
          className=" cursor-pointer bg-gray-800 hover: bg-gray-900 w-full p-2 font-bold uppercase
           text-white  disabled:bg-gray-400"
            disabled={!isValidActivity()}
        />
      </form>
    </>
  );
}
