

function Footer() {

    const sections = [
        {
            title: 'Comprar e saber Mais',
            links: ['iPhone 17 Pro', 'iPhone 17 Pro Max', 'Comparar modelos', 'Acessórios']
        },
        {
            title: 'Especificações',
            links: ['Características técnicas', 'Câmara', 'Bateria', 'Display']
        },
        {
            title: 'Suporte', 
            links: ['Suporte ao iPhone', 'AppleCare', 'iOS 19', 'Contato']
        },
        {
            title: 'Apple',
            links: ['Sobre a Apple', 'Newsroom', 'Privacidade', 'Carreiras'] 
        }
    ];

    const buttonLinks = ['Política de Privacidade', 'Termos de Uso', 'Vendas']

    return (

        <footer className="bg-gray-900 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    {sections.map((section, index) => (
                        <div key={index} className="space-y-4">
                            <h4 className="font-semibold mb-4">{section.title}</h4>                        
                            <ul className="space-y-2 text-sm text-gray-400">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a className="hover:text-white cursor-pointer"> {link} </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-6 border-t border-gray-700 text-xs">
                    <p className="mb-2">
                        Copyright © {new Date().getFullYear()} Apple Clone Company. Todos os direitos reservados.
                    </p>
                    <div className="flex flex-wrap space-x-3 text-white">
                        <a href="#" className="hover:text-gray-400">Política de Privacidade</a>
                        <span>|</span>
                        <a href="#" className="hover:text-gray-400">Termos de Uso</a>
                        <span>|</span>
                        <a href="#" className="hover:text-gray-400">Vendas</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;