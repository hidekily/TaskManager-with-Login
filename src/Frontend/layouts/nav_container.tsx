import { useState, useEffect } from "react";

const NavbarDiv = () =>{
    const [isDark, setIsDark] = useState(true)
    const [isLetter, setIsLetter] = useState(true)

    useEffect(() =>{
        const tema = isDark ? 'dark' : "light"
        const letra = isLetter ? 'small' : 'big'

        document.body.setAttribute('data-theme', tema)
        document.body.setAttribute('data-size', letra)
    }, [isDark, isLetter]);

    return(
        <>
            <div className="navbarcss">
                <div className="container_navbar1">
                    <p>teste</p>
                    <p>teste</p>
                    <p>teste</p>
                    <p>teste</p>
                </div>
                <div className="container_navbar2">
                    <button className="custom_button1" onClick={() => setIsDark(!isDark)}></button>
                    <button className="custom_button2" onClick={() => setIsLetter(!isLetter)}></button>
                    <button className="custom_button3"></button>
                </div>
            </div>
        </>
    );
}

export default NavbarDiv