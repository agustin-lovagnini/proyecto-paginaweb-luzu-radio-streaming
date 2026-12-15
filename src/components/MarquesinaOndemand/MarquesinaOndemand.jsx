import MarqueeModule from 'react-fast-marquee'
import { useTranslation } from 'react-i18next'
import './MarquesinaOndemand.css'

const Marquee = MarqueeModule.default?.default || MarqueeModule.default || MarqueeModule

const mensajes = [
    'comun.onDemand', 'comun.enVivo', 'comun.onDemand', 'comun.enVivo',
    'comun.onDemand', 'comun.enVivo', 'comun.onDemand', 'comun.enVivo',
    'comun.onDemand', 'comun.enVivo', 'comun.onDemand', 'comun.enVivo',
    'comun.onDemand', 'comun.enVivo', 'comun.onDemand', 'comun.enVivo',
]

function MarquesinaOndemand() {
    const { t } = useTranslation()
    return (
        <div className="marquesina-ondemand">
            <Marquee
                autoFill
                className="marquesina-ondemand__contenido"
                gradient={false}
                pauseOnHover={false}
                speed={28}
            >
                <div className="marquesina-ondemand__grupo">
                    {mensajes.map((mensaje, indice) => (
                        <span key={`${mensaje}-${indice}`}>
                            {t(mensaje)}
                        </span>
                    ))}
                </div>
            </Marquee>
        </div>
    )
}

export default MarquesinaOndemand
