"use client"

const ButtonTest = () => {
  return (
    <div>
        <button onClick={() => alert('Button clicked!')} className="bg-blue-500 text-white px-4 py-2 rounded absolute ">
            Click Me
        </button>
    </div>
  )
}

export default ButtonTest