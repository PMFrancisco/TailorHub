export const LogoWithName = ({ className = "" }) => {
  return (
    <div className={`${className} flex items-center gap-3 text-black`}>
      <img src="/images/logo.svg" alt="" className="h-11 w-11" />
      <span className="text-2xl font-semibold whitespace-nowrap">
        Restaurants List
      </span>
    </div>
  );
};
