import './Navigation.css';
import logo from '../../assets/images/logo.svg';
import units from '../../assets/images/icon-units.svg';
import dropdown from '../../assets/images/icon-dropdown.svg';


export function Navigation(){
    return (
        <>
        <nav>
            <img src={logo} alt="logo" className="nav_logo_image" />
            <button className='nav_btn'>
                <img src={units} alt="units" className='icon-units'/>
                Units
                <img src={dropdown} alt="dropdown" className='icon-dropdown' />
            </button>
        </nav>
        </>
    )
}