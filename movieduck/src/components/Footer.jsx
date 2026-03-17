function Footer() {
    const thisyear = new Date().getFullYear();
    return (
        <>
        <div className="footer">
            <p className="footer-text">
                &copy; Movieduck {thisyear} All rights are reserved
            </p>
        </div>
        </>
    )
}
export default Footer;