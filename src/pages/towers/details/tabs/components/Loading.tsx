import { Spin } from 'antd';

interface LoadingProps {
    tip?: string;
}

export default function Loading({ tip = 'Loading...' }: LoadingProps) {
    return (
        <div className="d-flex justify-content-center align-items-center p-5">
            <div style={{ textAlign: 'center' }}>
                <Spin size="large" />
                <div className="mt-3 text-muted">{tip}</div>
            </div>
        </div>
    );
}
