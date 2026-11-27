import { BRANDS } from "../../data/brand"
import "./Slider.css"
function BrandSlider() {

    return (
        <div className="w-full overflow-hidden">

            <div className="brand-track">

                {/* First set of logos */}
                <div className="brand-group">
                    {BRANDS.map((brand) => (
                        <div key={brand.id} className="brand-item">
                            <img
                                src={brand.logo}
                                alt={brand.name}
                            />
                        </div>
                    ))}
                </div>

                {/* Duplicate set of logos */}
                <div className="brand-group" aria-hidden="true">
                    {BRANDS.map((brand) => (
                        <div key={brand.id} className="brand-item">
                            <img
                                src={brand.logo}
                                alt=""
                            />
                        </div>
                    ))}
                </div>

            </div>

        </div>
    );
}

export default BrandSlider
