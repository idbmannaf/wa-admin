interface IProps {
  children: React.ReactNode;
}

export default function UICard({ children }: IProps) {
  return (
    <div className="card">
      <div className="card-body">{children}</div>
    </div>
  );
}
