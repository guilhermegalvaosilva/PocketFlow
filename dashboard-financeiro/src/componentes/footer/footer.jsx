import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__section">
          <h4>dashboard-financeiro</h4>
          <p>
            Projeto pessoal desenvolvido em React com foco em controlo
            financeiro, visualização de dados e boas práticas de frontend.
          </p>
        </div>

        <div className="footer__section">
          <h4>Desenvolvedor</h4>
          <p>Guilherme Silva</p>
          <p>Full Stack</p>
        </div>

        <div className="footer__section">
          <h4>Contacto</h4>
          <p>Email: Guilherme.galvao.dev@gmail.com</p>
          <p>Portugal - Liboa</p>
        </div>

        <div className="footer__section">
          <h4>Links</h4>
          <a href="https://github.com/dashboard">GitHub </a>
          <a href="www.linkedin.com/in/guilhermegalvao-dev">LinkedIn</a>
          <a href="#">Portfólio</a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {new Date().getFullYear()} dashboard-financeiro · Todos os direitos
          reservados
        </p>
      </div>
    </footer>
  );
}

export default Footer;
