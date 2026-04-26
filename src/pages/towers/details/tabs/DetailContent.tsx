import { QueryResult, useData, useEditPageTitle } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getTowerById } from "../../apis";
import './DetailContent.scss';
import Loading from "./components/Loading";
import ActiveAlarmsTable from "./components/ActiveAlarmsTable";


export type Battery = {
    id: string | number;
    batteryNumber: number | string;
    soc?: number | string | null;
    soh?: number | string | null;
    cycleCount?: number | null;
};

export default function DetailContent() {
    const { id } = useParams();
    const fetchTower: QueryResult = useQuery({
        queryKey: [`tower-${id}`, id],
        queryFn: ({ queryKey }) => getTowerById(queryKey[1]),
        enabled: !isNaN(Number(id)),
    });

    const { data: tower } = useData(fetchTower);

    useEditPageTitle(tower?.name);

    console.log(tower);
    


    {
        fetchTower.isFetching && <Loading tip="Loading tower Details..." />
    }
    return (
        <div className="tower-details p-4">

            <ActiveAlarmsTable />

            <div className="row g-4 mt-2">
                {/* Basic Information */}
                <div className="col-md-6">
                    <div className="card h-100">
                        <div className="card-header ">
                            <h5 className="card-title mb-0 ">Basic Information</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <strong>Tower ID:</strong> <span>{tower?.id}</span>
                            </div>
                            <div className="mb-3">
                                <strong>Chip ID:</strong> <span>{tower?.chipId}</span>
                            </div>
                            <div className="mb-3">
                                <strong>MNO Site ID:</strong> <span>{tower?.mnoSiteId}</span>
                            </div>
                            <div className="mb-3">
                                <strong>FTB Site ID:</strong> <span>{tower?.ftbSiteId}</span>
                            </div>
                            <div className="mb-3">
                                <strong>SIM Number:</strong> <span>{tower?.simNumber}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Location Information */}
                <div className="col-md-6">
                    <div className="card h-100">
                        <div className="card-header ">
                            <h5 className="card-title mb-0">Location Information</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <strong>Address:</strong> <span>{tower?.address}</span>
                            </div>
                            <div className="mb-3">
                                <strong>Region:</strong> <span>{tower?.region?.title}</span>
                            </div>
                            <div className="mb-3">
                                <strong>Zone:</strong> <span>{tower?.zone?.title}</span>
                            </div>
                            <div className="mb-3">
                                <strong>Cluster:</strong> <span>{tower?.cluster?.title}</span>
                            </div>
                            <div className="mb-3">
                                <strong>Coordinates:</strong> <span>{tower?.lat}, {tower?.lng}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Technical Details */}
                <div className="col-md-6">
                    <div className="card h-100">
                        <div className="card-header ">
                            <h5 className="card-title mb-0">Technical Details</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <strong>DC Voltage:</strong> <span>{tower?.dcVoltage}V</span>
                            </div>
                            <div className="mb-3">
                                <strong>LLVD Voltage:</strong> <span>{tower?.llvdVoltage}V</span>
                            </div>
                            <div className="mb-3">
                                <strong>SMU Lock:</strong>
                                <span className={`badge ms-2 ${tower?.isSmuLock ? 'bg-success' : 'bg-danger'}`}>
                                    {tower?.isSmuLock ? 'Enabled' : 'Disabled'}
                                </span>
                            </div>
                            <div className="mb-3">
                                <strong>BMS:</strong>
                                <span className={`badge ms-2 ${tower?.isBms ? 'bg-success' : 'bg-secondary'}`}>
                                    {tower?.isBms ? 'Enabled' : 'Disabled'}
                                </span>
                            </div>
                            <div className="mb-3">
                                <strong>Solar:</strong>
                                <span className={`badge ms-2 ${tower?.hasSolar ? 'bg-success' : 'bg-secondary'}`}>
                                    {tower?.hasSolar ? 'Enabled' : 'Disabled'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tenant Load & Battery Information */}
                <div className="col-md-6">
                    <div className="card h-100">
                        <div className="card-header ">
                            <h5 className="card-title mb-0">System Information</h5>
                        </div>
                        <div className="card-body">
                            {/* <div className="mb-4">
                                <h6 className="mb-3">Tenant Loads</h6>
                                {tower?.tenantsLoad?.map((tenant) => (
                                
                                    <div key={tenant.id} className="mb-2">
                                        <strong>Tenant {tenant.name}:</strong> {tenant.maxLoadValue}A
                                    </div>
                                ))}
                            </div> */}
                            <div>
                                <h6 className="mb-3">Batteries</h6>
                                {tower?.batteries?.map((battery: Battery) => (
                                    <div key={battery.id} className="mb-2">
                                        <strong>Battery {battery.batteryNumber}</strong>
                                        <div className="ms-3">
                                            <div>SOC: {battery.soc || 'N/A'}</div>
                                            <div>SOH: {battery.soh || 'N/A'}</div>
                                            <div>Cycle Count: {battery.cycleCount || 'N/A'}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
