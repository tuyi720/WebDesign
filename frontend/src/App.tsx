import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import AppLayout from './components/AppLayout';

export default function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <AppLayout />
    </ConfigProvider>
  );
}
