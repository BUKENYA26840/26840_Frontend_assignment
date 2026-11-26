function LibraryButton({ buttonLabel, buttonAction }) {
  return <button type="button" onClick={buttonAction}>{buttonLabel}</button>;
}

export default LibraryButton;
