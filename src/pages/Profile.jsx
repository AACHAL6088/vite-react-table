import React from 'react'
import { useForm } from 'react-hook-form'

export default function Profile(){
  const { register, handleSubmit, formState:{errors} } = useForm({
    defaultValues:{ first:'', middle:'', last:'', email:'', phone:'', address:'' }
  })
  const onSubmit = data => alert(JSON.stringify(data, null, 2))
  return (
    <div>
      <div className="gradient card" style={{marginBottom:12}}>
        <h3>Personal Details</h3>
        <p>Make changes to your Profile Account here. Click save when you're done.</p>
      </div>

      <form className="card" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-row">
          <input className="input" placeholder="First name" {...register('first',{required:true})} />
          <input className="input" placeholder="Middle name" {...register('middle')} />
          <input className="input" placeholder="Last name" {...register('last',{required:true})} />
        </div>
        {errors.first && <div style={{color:'red'}}>First name required</div>}
        {errors.last && <div style={{color:'red'}}>Last name required</div>}

        <div style={{marginTop:12}}>
          <input className="input" placeholder="Email" {...register('email',{required:true, pattern:/^\S+@\S+\.\S+$/})} />
          {errors.email && <div style={{color:'red'}}>Valid email required</div>}
        </div>

        <div style={{marginTop:12}}>
          <input className="input" placeholder="Phone" {...register('phone',{required:true})} />
        </div>

        <div style={{marginTop:12}}>
          <textarea className="input" placeholder="Address" {...register('address',{required:true})} />
        </div>

        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Save</button>
        </div>
      </form>
    </div>
  )
}
