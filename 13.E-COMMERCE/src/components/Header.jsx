import React, { useState } from 'react'
import '../css/Header.css';
import { BsBasket2 } from "react-icons/bs";
import { CiLight } from "react-icons/ci";
import { MdOutlineDarkMode } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { Badge } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setDrawer } from '../redux/slices/basketSlice';

function Header() {
    const [theme, setTheme] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { products } = useSelector((store) => store.basket);

    const changeTheme = () => {
        const root = document.getElementById('root');

        if (theme) {
            root.style.backgroundColor = "black";
            root.style.color = "#fff";
        }
        else {
            root.style.backgroundColor = "#fff";
            root.style.color = "black";
        }
        setTheme(!theme);
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className='flex-row' onClick={() => navigate("/")}>
                <img className='logo' src='./src/images/logo.png'></img>
                <p className='logo-text'>BUSE A.Ş</p>
            </div>
            <div className='flex-row'>
                <input className='search-input' type='text' placeholder='Bir şeyler ara' />
                <div>
                    {
                        theme ? <MdOutlineDarkMode className='icon' onClick={changeTheme} /> : <CiLight className='icon' onClick={changeTheme} />
                    }
                    <Badge onClick={() => dispatch(setDrawer())} badgeContent={products.length} color='error'>
                        <BsBasket2 style={{ marginRight: '6px' }} className='icon' />
                    </Badge>
                </div>

            </div>
        </div>
    )
}

export default Header