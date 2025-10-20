const Footer = () => {
  return (
    <>
      <footer className="">
        <div className="bg-gray-500 p-6 sm:p-12  px-4 grid gap-8 lg:grid-cols-2">
          <div className="flex gap-12 max-sm:flex-col max-sm:gap-4">
            <div>
              <h3 className="text-white font-serif text-xl mb-4">Endereço</h3>
              <p className="text-gray-900">
                Rua da zé, 123 <br />
                Bairro Centro <br />
                São Paulo, RJ
              </p>
            </div>
            <div className="text">
              <h3 className="text-white font-serif text-xl mb-4">Contato</h3>
              <p className="text-gray-900">
                contato@vendas.com <br />
                +55 (11) 99999-9999
              </p>
            </div>
          </div>
          <div className="lg:justify-self-end ">
            
            <p className="text-gray-900">Conecte-se com a natureza</p>
         
        </div>
        </div>
           <div className="text-gray-900 bg-gray-500 flex justify-between items-center gap-8 px-2 max-sm:flex-col-reverse">
          <p className="">© 2025 Forest. All Rights Reserved.</p>
          <ul className="flex gap-8 ">
            <li>
              <a className="hover:text-verde-300 " href="www.instagram.com">
                Instagram
              </a>
            </li>
            <li>
              <a className="hover:text-verde-300" href="www.linkedin.com">
                Linkedin
              </a>
            </li>
            <li>
              <a className="hover:text-verde-300" href="www.facebook.com">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
};

export { Footer };
