import { Tabs as AntTabs } from 'antd';
import { useSearchParams } from 'react-router-dom';
import AlarmManagement from './tab/AlarmManagement';
import Firmware from './Firmware';
import Config from './Config';
import Load from './Load';
import DetailContent from './DetailContent';



export default function Tabs() {
  const [searchParams, setSearchParams] = useSearchParams();
  // Default to Alarm Management tab ('details' is the default tab)
  const activeKey = searchParams.get('tab') || 'details';

  const handleTabChange = (key: string) => {
    setSearchParams({ tab: key }, { replace: true });
  };

  const items = [
    {
      key: 'details',
      label: 'Details',
      children: <DetailContent/>
    },
    {
      key: 'alarm-management',
      label: 'Alarm Management',
      children: <AlarmManagement  />
    },
    {
      key: 'firmware',
      label: 'Firmware',
      children: <Firmware  />
    },
    {
      key: 'config',
      label: 'Config',
      children: <Config />
    },
    {
      key: 'load',
      label: 'Load',
      children: <Load  />
    }
  ];

  return (
    <AntTabs 
      activeKey={activeKey} 
      onChange={handleTabChange}
      items={items}
    />
  );
}
