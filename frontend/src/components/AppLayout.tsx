import { Layout, Menu, Switch, Typography, Space, Badge, type MenuProps } from 'antd';
import { useState } from 'react';
import { checkItems, firstLevelMenus, secondLevelMenus } from '../data/mockPlugins';
import { useMenuStore } from '../store/menuStore';
import CheckItemList from './CheckItemList';

const { Sider, Content, Header } = Layout;
const { Text } = Typography;

export default function AppLayout() {
  const { selectedSecondKey, hideNoRisk, setSelectedSecondKey, toggleHideNoRisk } = useMenuStore();
  const [openKeys, setOpenKeys] = useState<string[]>(['structure']);

  const menuItems: MenuProps['items'] = firstLevelMenus.map((first) => {
    const children = secondLevelMenus
      .filter((s) => s.firstLevelKey === first.key)
      .map((second) => {
        const riskCount = checkItems.filter(
          (c) => c.secondLevelKey === second.key && c.riskLevel !== 'none',
        ).length;
        return {
          key: second.key,
          label: (
            <Space>
              <span>{second.label}</span>
              {riskCount > 0 && <Badge count={riskCount} size="small" />}
            </Space>
          ),
        };
      });
    return { key: first.key, label: first.label, children };
  });

  const currentSecond = secondLevelMenus.find((s) => s.key === selectedSecondKey);
  const currentFirst = firstLevelMenus.find((f) => f.key === currentSecond?.firstLevelKey);

  const visibleCount = checkItems.filter(
    (c) => c.secondLevelKey === selectedSecondKey && (c.riskLevel !== 'none' || c.anomalyCount > 0),
  ).length;
  const totalCount = checkItems.filter((c) => c.secondLevelKey === selectedSecondKey).length;

  return (
    <Layout style={{ height: '100vh' }}>
      <Sider width={220} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>
        <div
          style={{
            padding: '14px 16px',
            borderBottom: '1px solid #f0f0f0',
            background: '#fafafa',
          }}
        >
          <Text strong style={{ fontSize: 15 }}>
            质检导航
          </Text>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[selectedSecondKey]}
          openKeys={openKeys}
          onOpenChange={(keys) => setOpenKeys(keys)}
          items={menuItems}
          onSelect={({ key }) => setSelectedSecondKey(key)}
          style={{ border: 'none', fontSize: 13 }}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            background: '#fff',
            borderBottom: '1px solid #f0f0f0',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 52,
            lineHeight: '52px',
          }}
        >
          <Space>
            <Text type="secondary" style={{ fontSize: 13 }}>
              {currentFirst?.label}
            </Text>
            <Text type="secondary" style={{ fontSize: 13 }}>
              /
            </Text>
            <Text strong style={{ fontSize: 14 }}>
              {currentSecond?.label}
            </Text>
            {hideNoRisk && totalCount > 0 && (
              <Text type="secondary" style={{ fontSize: 12 }}>
                （显示 {visibleCount} / {totalCount} 项）
              </Text>
            )}
          </Space>
          <Space>
            <Text type="secondary" style={{ fontSize: 13 }}>
              隐藏无异常/无风险项
            </Text>
            <Switch checked={hideNoRisk} onChange={toggleHideNoRisk} size="small" />
          </Space>
        </Header>

        <Content
          style={{ padding: 20, overflow: 'auto', background: '#f5f5f5' }}
        >
          <CheckItemList />
        </Content>
      </Layout>
    </Layout>
  );
}
