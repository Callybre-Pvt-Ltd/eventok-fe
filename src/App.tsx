import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, theme as antTheme } from 'antd';
import { ChevronDown } from 'lucide-react';
import { ApiError } from '@/api/client';
import { AuthProvider } from '@/hooks/auth/use-auth';
import { useQueryCacheReset } from '@/hooks/auth/use-query-cache-reset';
import { BasketProvider } from '@/hooks/storefront/use-basket';
import { ThemeProvider, useTheme, fontFamily } from '@/theme';
import { AppRouter } from '@/routes/AppRouter';
import '@/i18n';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // A 4xx will not fix itself on retry; transient failures get two more tries.
      retry: (failureCount, error) =>
        !(
          error instanceof ApiError &&
          error.status >= 400 &&
          error.status < 500
        ) && failureCount < 2,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  },
});

function ThemedApp() {
  const { palette, mode } = useTheme();
  useQueryCacheReset();

  return (
    <ConfigProvider
      select={{ suffixIcon: <ChevronDown size={16} aria-hidden="true" /> }}
      theme={{
        algorithm: antTheme.defaultAlgorithm,
        token: {
          colorPrimary: palette.primary,
          colorLink: palette.primary,
          colorInfo: palette.primary,
          fontFamily: fontFamily.body,
          borderRadius: 10,
          controlHeight: 42,
          controlHeightLG: 48,
          controlHeightSM: 34,
          colorBgContainer: palette.surface,
          colorBgLayout: palette.backgroundAlt,
          colorText: palette.text,
          colorBorder: palette.border,
          colorPrimaryBg: palette.primaryLight,
          boxShadow: 'none',
          boxShadowSecondary:
            '0 10px 25px -5px rgba(0, 0, 0, 0.14), 0 8px 10px -6px rgba(0, 0, 0, 0.08)',
          boxShadowTertiary: 'none',
          controlOutline: 'rgba(234, 88, 12, 0.18)',
        },
        components: {
          Button: {
            primaryShadow: 'none',
            defaultShadow: 'none',
            dangerShadow: 'none',
            borderRadius: 10,
            borderRadiusLG: 10,
            borderRadiusSM: 8,
            fontWeight: 600,
            contentFontSizeLG: 15,
            colorPrimaryHover: palette.primaryDark,
            defaultHoverBorderColor: palette.textMuted,
            defaultHoverColor: palette.text,
            defaultHoverBg: palette.background,
            paddingInline: 18,
            paddingInlineLG: 24,
            paddingInlineSM: 12,
          },
          Form: {
            labelHeight: 'auto',
            verticalLabelPadding: '0 0 6px',
            itemMarginBottom: 18,
          },
          Table: {
            headerBg: palette.background,
            headerColor: palette.textSecondary,
            headerSplitColor: 'transparent',
            rowHoverBg: palette.background,
            borderColor: palette.border,
            colorBgContainer: palette.surface,
          },
          Menu: {
            itemSelectedBg: palette.primaryLight,
            itemSelectedColor: palette.primary,
            itemHoverBg: palette.backgroundTint,
            colorBgContainer: palette.surface,
          },
          Card: {
            borderRadiusLG: 16,
            colorBgContainer: palette.surface,
            colorBorderSecondary: palette.border,
          },
          Tag: {
            defaultBg: palette.primaryLight,
            defaultColor: mode === 'dark' ? '#FDBA74' : palette.primaryDark,
          },
          Modal: {
            borderRadiusLG: 16,
            contentBg: palette.surface,
            headerBg: palette.surface,
            titleFontSize: 20,
            titleLineHeight: 1.3,
            paddingContentHorizontalLG: 28,
            paddingMD: 20,
          },
          Input: {
            borderRadius: 10,
            paddingBlock: 9,
            controlHeight: 42,
            activeBorderColor: palette.primary,
            hoverBorderColor: palette.textMuted,
            colorBgContainer: palette.surface,
            colorText: palette.text,
            colorBorder: palette.border,
          },
          InputNumber: {
            borderRadius: 10,
            controlHeight: 42,
            colorBgContainer: palette.surface,
            colorText: palette.text,
            colorBorder: palette.border,
          },
          DatePicker: {
            borderRadius: 10,
            controlHeight: 42,
            colorBgContainer: palette.surface,
            colorBgElevated: palette.surfaceElevated,
            colorText: palette.text,
            colorTextPlaceholder: palette.textMuted,
            colorBorder: palette.border,
            activeBorderColor: palette.primary,
            hoverBorderColor: palette.textMuted,
            cellActiveWithRangeBg: palette.primaryLight,
            cellHoverWithRangeBg: palette.backgroundTint,
          },
          Select: {
            borderRadius: 10,
            controlHeight: 42,
            colorBgContainer: palette.surface,
            colorText: palette.text,
            colorBorder: palette.border,
            hoverBorderColor: palette.textMuted,
            activeBorderColor: palette.primary,
            optionHeight: 38,
            optionPadding: '8px 12px',
            optionSelectedBg: palette.primaryLight,
            optionSelectedColor: palette.primaryDark,
            optionSelectedFontWeight: 600,
            optionActiveBg: palette.background,
          },
          Dropdown: {
            colorBgElevated: palette.surface,
            colorText: palette.text,
            controlItemBgHover: palette.background,
            paddingBlock: 8,
          },
          Popover: {
            colorBgElevated: palette.surface,
            colorText: palette.text,
          },
          Tooltip: {
            colorBgSpotlight: mode === 'dark' ? '#241444' : '#1A1028',
            colorTextLightSolid: '#FFFFFF',
          },
        },
      }}
    >
      <AuthProvider>
        <BasketProvider>
          <AppRouter />
        </BasketProvider>
      </AuthProvider>
    </ConfigProvider>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ThemedApp />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
