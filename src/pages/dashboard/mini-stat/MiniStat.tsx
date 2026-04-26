interface IProps {
  title: string;
  count: number;
  children: React.ReactNode;
}

export default function MiniStat({ title, count, children }: IProps) {
  return (
    <div className="card">
      <div className="card-body mini-stat-card">
        <div className="mini-stat">
          {children}
          <div className="mini-stat-info">
            <span className="counter text-success">{count}</span>
            {/* <div className="fs-6 fw-bold">{title}</div> */}
            <div>{title}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
