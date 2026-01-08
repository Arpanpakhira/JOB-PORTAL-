const Spinner = ({ overlay }) => {
  return (
    <div className={overlay ? "spinner-overlay" : ""}>
      <div className="spinner-border text-light" role="status"></div>
    </div>
  );
};

export default Spinner;
