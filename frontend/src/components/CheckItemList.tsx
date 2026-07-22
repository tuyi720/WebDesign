import { Card, Tag, Space, Typography, Button, Tooltip, Empty } from 'antd';
import {
  PlayCircleOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  LoadingOutlined,
  ClockCircleOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { checkItems } from '../data/mockPlugins';
import { useMenuStore } from '../store/menuStore';
import type { CheckItem, CheckStatus, RiskLevel } from '../types/plugin';

const { Text } = Typography;

const statusConfig: Record<CheckStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: '未执行', color: 'default', icon: <ClockCircleOutlined /> },
  running: { label: '进行中', color: 'processing', icon: <LoadingOutlined spin /> },
  success: { label: '已完成', color: 'success', icon: <CheckCircleOutlined /> },
  failed: { label: '失败', color: 'error', icon: <ExclamationCircleOutlined /> },
  expired: { label: '已过期', color: 'warning', icon: <WarningOutlined /> },
};

const riskConfig: Record<RiskLevel, { label: string; color: string }> = {
  none: { label: '无风险', color: 'success' },
  low: { label: '低风险', color: 'blue' },
  medium: { label: '中风险', color: 'orange' },
  high: { label: '高风险', color: 'red' },
  critical: { label: '严重', color: 'error' },
};

function CheckItemCard({ item }: { item: CheckItem }) {
  const s = statusConfig[item.status];
  const r = riskConfig[item.riskLevel];
  const isExpired = item.status === 'expired';
  const scoreColor =
    item.score === undefined
      ? '#999'
      : item.score >= 90
      ? '#52c41a'
      : item.score >= 70
      ? '#faad14'
      : '#ff4d4f';

  return (
    <Card
      size="small"
      style={{ marginBottom: 10, opacity: isExpired ? 0.72 : 1 }}
      styles={{ body: { padding: '12px 16px' } }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Space align="center" wrap style={{ marginBottom: 4 }}>
            <Text strong style={{ fontSize: 14 }}>{item.name}</Text>
            <Tag icon={s.icon} color={s.color} style={{ margin: 0 }}>
              {s.label}
            </Tag>
            {isExpired && (
              <Tooltip title="评价基于旧标准，可用最新标准重评（不触发基础重算）">
                <Tag color="warning" style={{ margin: 0, fontSize: 11 }}>基于旧标准</Tag>
              </Tooltip>
            )}
          </Space>
          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>
            {item.description}
          </Text>
          {item.lastRunAt && (
            <Text type="secondary" style={{ fontSize: 11, marginTop: 2, display: 'block' }}>
              上次执行：{item.lastRunAt}
            </Text>
          )}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 6,
            flexShrink: 0,
          }}
        >
          <Space>
            <Tag color={r.color}>{r.label}</Tag>
            {item.anomalyCount > 0 && (
              <Tag icon={<ExclamationCircleOutlined />} color="volcano">
                {item.anomalyCount} 项异常
              </Tag>
            )}
          </Space>
          {item.score !== undefined && (
            <Text style={{ fontSize: 22, fontWeight: 700, lineHeight: 1, color: scoreColor }}>
              {item.score}
            </Text>
          )}
          <Button
            size="small"
            icon={<PlayCircleOutlined />}
            type={item.status === 'pending' ? 'primary' : 'default'}
          >
            {item.status === 'pending' ? '执行质检' : '重新执行'}
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default function CheckItemList() {
  const { selectedSecondKey, hideNoRisk } = useMenuStore();

  const all = checkItems.filter((c) => c.secondLevelKey === selectedSecondKey);
  const visible = hideNoRisk ? all.filter((c) => c.riskLevel !== 'none' || c.anomalyCount > 0) : all;

  if (all.length === 0) {
    return <Empty description="该分类暂无质检项" style={{ marginTop: 60 }} />;
  }

  if (visible.length === 0) {
    return (
      <Empty
        description="所有质检项均无异常/无风险（已被过滤隐藏）"
        style={{ marginTop: 60 }}
      />
    );
  }

  return (
    <div>
      {visible.map((item) => (
        <CheckItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
