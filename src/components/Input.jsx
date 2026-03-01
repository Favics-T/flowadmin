import React from 'react'

function Input({
  value,
  placeholder,
  onChange,
  type = "text",
  name
}) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className="
        w-full
        px-4 py-3
        rounded-lg
        bg-[#1f2b15]
        border border-[#324a23]
        text-amber-50
        placeholder:text-amber-200/40
        focus:outline-none
        focus:ring-1
        focus:ring-green-900
        focus:border-green-900
        transition-all
        duration-300
      "
    />
  )
}

export default Input