import Marquee from "react-fast-marquee";

export function MarqueeComponent() {
    return (
        <div className="overflow-hidden">
            <Marquee gradient={false} speed={40} className="py-3">
                <p className="text-xs md:text-sm font-medium text-text-muted mx-10 tracking-wide">
                    Os horários podem sofrer alterações sem aviso prévio. Verifique sempre as informações mais recentes.
                </p>
                <p className="text-xs md:text-sm font-medium text-text-muted mx-10 tracking-wide">
                    Verifique as rotas sempre, elas podem ter divergências. Baixe o app oficial{" "}
                    <a
                        href="https://play.google.com/store/apps/details?id=br.com.m2m.meuonibus&hl=pt_BR"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-primary font-semibold underline underline-offset-2"
                    >
                        Meu Ônibus Fortaleza
                    </a>
                    .
                </p>
                <p className="text-xs md:text-sm font-medium text-text-muted mx-10 tracking-wide">
                    Projeto independente para consulta rápida de itinerários e tabelas horárias.
                </p>
            </Marquee>
        </div>
    );
}