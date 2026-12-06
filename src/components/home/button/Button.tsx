
type Size = {
    width: number;
    height: number;
};

type dynamicButton = {
    size : Size;
    children: React.ReactNode;
}

export default function Button({size, children} : dynamicButton) {
  return (
    <button 
        
        style={{
            width: `${size.width}px`,
            height: `${size.height}px`,
        }}
        className="bg-yellow-500 text-white rounded-lg">
            
            {children}
    </button>
  )
}
