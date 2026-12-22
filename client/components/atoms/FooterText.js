export const FooterText = () => {
  const date = new Date();
  const year = date.getFullYear();

  return ( <p className="font-sans text-base leading-6 text-black">
    Restaurants List – {year}
  </p>
);

}
