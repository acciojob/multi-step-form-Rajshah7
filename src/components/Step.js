import React from "react";

const Step = ({step,formData,setFormData,nextStep,prevStep,handleSubmit}) => {

    const handleChange = (e) => {
        const {name,value} = e.target;

        setFormData({
            ...formData,
            [name] : value
        })
    }
    return(
        <div>
            <form>
                {step === 1 && (
                   <div>
                        <label htmlFor="firstName">First Name:</label>
                        <input 
                            type="text"
                            name="firstName"
                            id="first_name"
                            placeholder="First Name"
                            value={formData.firstName}
                            onChange={handleChange}
                        />

                        <label htmlFor="lastName">First Name:</label>
                        <input 
                            type="text"
                            name="lastName"
                            id="last_name"
                            placeholder="Last Name"
                            value={formData.lastName}
                            onChange={handleChange}
                        />

                        <button onClick={nextStep}>
                            Next
                        </button>

                   </div> 
                )}

                {step === 2 && (
                   <div>
                        <label htmlFor="model">Model:</label>
                        <input 
                            type="text"
                            name="model"
                            id="model"
                            placeholder="model"
                            value={formData.model}
                            onChange={handleChange}
                        />

                        <label htmlFor="carPrice">Car Price:</label>
                        <input 
                            type="text"
                            name="carPrice"
                            id="car_price"
                            placeholder="Last Name"
                            value={formData.carPrice}
                            onChange={handleChange}
                        />

                        <button onClick={prevStep}>
                            prev
                        </button>
                        <button onClick={nextStep}>
                            Next
                        </button>

                        

                   </div> 
                )}

                {step === 3 && (
                   <div>
                        <label htmlFor="model">card_info:</label>
                        <input 
                            type="text"
                            name="cardInfo"
                            id="card_info"
                            placeholder="Card Information"
                            value={formData.cardInfo}
                            onChange={handleChange}
                        />

                        <label htmlFor="carPrice">expiry_date:</label>
                        <input 
                            type="text"
                            name="expiryDate"
                            id="expiry_date"
                            placeholder="Expiry Date"
                            value={formData.expiryDate}
                            onChange={handleChange}
                        />

                        <button onClick={prevStep}>
                            prev
                        </button>
                        <button onClick={handleSubmit}>
                            Submit
                        </button>

                        

                   </div> 
                )}
            </form>
        </div>
    )
}

export default Step;