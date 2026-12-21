import dayjs from 'dayjs';
import { Button, Drawer, Input, Popconfirm, Select, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { AlertTriangle, Eye, Mail, Phone, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminTableCard } from '@/components/ui/admin-table';
import {
  Field,
  FieldLabel,
  FormModal,
  PreviewCard,
  PreviewRow,
  PreviewValue,
} from '@/components/ui/form-modal';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { Booking } from '@/types';
import {
  BOOKING_STATUS_COLOR,
  getBookingAddressDisplay,
  getPaymentBadgeMeta,
  getVendorStatusLabelKey,
  REJECT_REASONS,
  useVendorBookings,
  VENDOR_STATUS_FILTERS,
} from './helper';
import {
  ActionRow,
  AddressCardBox,
  CardTitle,
  CellStack,
  ContactLink,
  DesktopTableWrap,
  DrawerFooterActions,
  DrawerHeaderMeta,
  DrawerLabel,
  DrawerSection,
  DrawerValue,
  FilterBar,
  FilterLeft,
  HeaderWrap,
  MetaRow,
  MobileBookingCard,
  MobileBookingList,
  MobileCardActions,
  MobileCardHead,
  ModalSelectWrap,
  PageSubtitle,
  PageTitle,
  PreviewThumb,
  PricingCardBox,
  PricingRow,
  PricingRowDivider,
  RefundNotice,
  SearchInputWrap,
  StatusFilterWrap,
  StrongText,
  SwatchDot,
  SwatchGroup,
  TableActionBtn,
  TagsGroup,
} from './styled';

interface CustomizationSlice {
  objectName: string;
  colors?: string[];
  colorNames?: string[];
}

export default function VendorBookingsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const vb = useVendorBookings();

  const statusLabel = (status: string) => {
    const key = getVendorStatusLabelKey(status);
    return key ? t(key) : status;
  };

  if (vb.isLoading) return <LoadingState />;
  if (vb.isError) {
    return (
      <ErrorState
        message={vb.error ?? t('vendor.loadBookingsError')}
        onRetry={() => void vb.refetch()}
      />
    );
  }

  const columns: ColumnsType<Booking> = [
    {
      title: t('vendor.bookingId'),
      dataIndex: 'id',
      key: 'id',
      render: (id, b) => (
        <CellStack>
          <code>#{String(id).slice(0, 8)}</code>
          {b.consolidatedReference && (
            <Tag color="orange">{b.consolidatedReference}</Tag>
          )}
          <MetaRow>
            {t('vendor.bookedOn')}: {dayjs(b.createdAt).format('DD MMM')}
          </MetaRow>
        </CellStack>
      ),
    },
    {
      title: t('vendor.customer'),
      key: 'customer',
      render: (_, b) => {
        const addr = getBookingAddressDisplay(b);
        return (
          <CellStack>
            <StrongText>{b.customerName || 'Customer'}</StrongText>
            {b.customerPhone && (
              <MetaRow>
                <ContactLink
                  href={`tel:${b.customerPhone}`}
                  onClick={e => e.stopPropagation()}
                >
                  {b.customerPhone}
                </ContactLink>
              </MetaRow>
            )}
            {addr.primaryLine && <MetaRow>{addr.primaryLine}</MetaRow>}
          </CellStack>
        );
      },
    },
    {
      title: t('vendor.serviceOrPackage'),
      key: 'service',
      render: (_, b) => (
        <CellStack>
          <StrongText>
            {b.serviceName || t('vendor.serviceOrPackage')}
          </StrongText>
          {b.eventType && <MetaRow>{b.eventType}</MetaRow>}
          {b.guestCount > 0 && (
            <MetaRow>
              {b.guestCount} {t('vendor.guestCountLabel')}
            </MetaRow>
          )}
        </CellStack>
      ),
    },
    {
      title: t('vendor.eventDate'),
      key: 'date',
      render: (_, b) => (
        <CellStack>
          <StrongText>{dayjs(b.eventDate).format('DD MMM YYYY')}</StrongText>
          {b.eventTime && <MetaRow>{b.eventTime}</MetaRow>}
        </CellStack>
      ),
    },
    {
      title: t('vendor.amount'),
      key: 'amount',
      render: (_, b) => {
        const payMeta = getPaymentBadgeMeta(b.paymentStatus);
        return (
          <CellStack>
            <StrongText>
              ₹{Number(b.totalAmount ?? 0).toLocaleString('en-IN')}
            </StrongText>
            <TagsGroup>
              <Tag color={payMeta.color}>{t(payMeta.labelKey)}</Tag>
            </TagsGroup>
          </CellStack>
        );
      },
    },
    {
      title: t('vendor.status'),
      dataIndex: 'status',
      key: 'status',
      render: status => (
        <Tag color={BOOKING_STATUS_COLOR[status] || 'default'}>
          {statusLabel(status)}
        </Tag>
      ),
    },
    {
      title: t('vendor.action'),
      key: 'action',
      render: (_, b) => {
        const rowBusy = vb.pendingActionId === b.id;
        return (
          <ActionRow onClick={e => e.stopPropagation()}>
            <TableActionBtn
              type="default"
              icon={<Eye size={14} />}
              onClick={() => vb.setSelectedBooking(b)}
            >
              {t('vendor.viewDetails')}
            </TableActionBtn>

            {b.status === 'pending_vendor_acceptance' && (
              <>
                <Popconfirm
                  title={t('vendor.approveConfirmTitle')}
                  description={t('vendor.approveConfirmCopy', {
                    customer: b.customerName || 'the customer',
                  })}
                  okText={t('vendor.confirmApprove')}
                  cancelText={t('common.cancel')}
                  onConfirm={() => void vb.approveBooking(b.id)}
                >
                  <TableActionBtn
                    type="primary"
                    loading={rowBusy && vb.isAcceptPending}
                    disabled={Boolean(vb.pendingActionId) && !rowBusy}
                  >
                    {t('vendor.approve')}
                  </TableActionBtn>
                </Popconfirm>

                <TableActionBtn
                  danger
                  type="default"
                  loading={rowBusy && vb.isRejectPending}
                  disabled={Boolean(vb.pendingActionId) && !rowBusy}
                  onClick={() => vb.openReject(b)}
                >
                  {t('vendor.reject')}
                </TableActionBtn>
              </>
            )}
          </ActionRow>
        );
      },
    },
  ];

  const active = vb.selectedBooking;
  const activeAddr = active ? getBookingAddressDisplay(active) : null;
  const activePayMeta = getPaymentBadgeMeta(active?.paymentStatus);
  const customizationObj = active?.customizations as
    | {
        combinationName?: string;
        previewUrl?: string;
        selections?: CustomizationSlice[];
      }
    | null
    | undefined;

  return (
    <>
      <HeaderWrap>
        <PageTitle $palette={palette}>{t('vendor.bookingsTitle')}</PageTitle>
        <PageSubtitle>{t('vendor.bookingsSubtitle')}</PageSubtitle>
      </HeaderWrap>

      <FilterBar>
        <FilterLeft>
          <SearchInputWrap>
            <Input
              placeholder="Search customer, service, address, or booking ID..."
              prefix={<Search size={14} />}
              value={vb.search}
              onChange={e => vb.setSearch(e.target.value)}
              allowClear
              size="large"
            />
          </SearchInputWrap>
          <StatusFilterWrap>
            <Select
              value={vb.statusFilter}
              onChange={vb.setStatusFilter}
              size="large"
              options={VENDOR_STATUS_FILTERS.map(f => ({
                value: f,
                label: f === 'all' ? t('vendor.filterAll') : statusLabel(f),
              }))}
            />
          </StatusFilterWrap>
        </FilterLeft>
      </FilterBar>

      {vb.bookings.length === 0 ? (
        <EmptyState description={t('vendor.noBookings')} />
      ) : (
        <>
          <DesktopTableWrap>
            <AdminTableCard>
              <Table
                dataSource={vb.bookings}
                columns={columns}
                rowKey="id"
                pagination={{ pageSize: 10, showSizeChanger: false }}
                onRow={record => ({
                  onClick: () => vb.setSelectedBooking(record),
                })}
              />
            </AdminTableCard>
          </DesktopTableWrap>

          <MobileBookingList>
            {vb.bookings.map(b => {
              const addr = getBookingAddressDisplay(b);
              const payMeta = getPaymentBadgeMeta(b.paymentStatus);
              const rowBusy = vb.pendingActionId === b.id;
              return (
                <MobileBookingCard
                  key={b.id}
                  onClick={() => vb.setSelectedBooking(b)}
                >
                  <MobileCardHead>
                    <div>
                      <TagsGroup>
                        <code>#{String(b.id).slice(0, 8)}</code>
                        {b.consolidatedReference && (
                          <Tag color="orange">{b.consolidatedReference}</Tag>
                        )}
                      </TagsGroup>
                      <CardTitle>
                        {b.serviceName || t('vendor.serviceOrPackage')}
                      </CardTitle>
                    </div>
                    <Tag color={BOOKING_STATUS_COLOR[b.status] || 'default'}>
                      {statusLabel(b.status)}
                    </Tag>
                  </MobileCardHead>

                  <CellStack>
                    <StrongText>{b.customerName || 'Customer'}</StrongText>
                    {b.customerPhone && <MetaRow>{b.customerPhone}</MetaRow>}
                    {addr.primaryLine && <MetaRow>{addr.primaryLine}</MetaRow>}
                    <MetaRow>
                      {t('vendor.eventDate')}:{' '}
                      {dayjs(b.eventDate).format('DD MMM YYYY')}
                      {b.eventTime ? ` · ${b.eventTime}` : ''}
                    </MetaRow>
                    <TagsGroup>
                      <StrongText>
                        ₹{Number(b.totalAmount ?? 0).toLocaleString('en-IN')}
                      </StrongText>
                      <Tag color={payMeta.color}>{t(payMeta.labelKey)}</Tag>
                    </TagsGroup>
                  </CellStack>

                  <MobileCardActions onClick={e => e.stopPropagation()}>
                    <Button
                      icon={<Eye size={14} />}
                      onClick={() => vb.setSelectedBooking(b)}
                    >
                      {t('vendor.viewDetails')}
                    </Button>
                    {b.status === 'pending_vendor_acceptance' && (
                      <>
                        <Popconfirm
                          title={t('vendor.approveConfirmTitle')}
                          description={t('vendor.approveConfirmCopy', {
                            customer: b.customerName || 'the customer',
                          })}
                          okText={t('vendor.confirmApprove')}
                          cancelText={t('common.cancel')}
                          onConfirm={() => void vb.approveBooking(b.id)}
                        >
                          <Button
                            type="primary"
                            loading={rowBusy && vb.isAcceptPending}
                            disabled={Boolean(vb.pendingActionId) && !rowBusy}
                          >
                            {t('vendor.approve')}
                          </Button>
                        </Popconfirm>
                        <Button
                          danger
                          loading={rowBusy && vb.isRejectPending}
                          disabled={Boolean(vb.pendingActionId) && !rowBusy}
                          onClick={() => vb.openReject(b)}
                        >
                          {t('vendor.reject')}
                        </Button>
                      </>
                    )}
                  </MobileCardActions>
                </MobileBookingCard>
              );
            })}
          </MobileBookingList>
        </>
      )}

      <Drawer
        title={t('vendor.bookingDetailsTitle')}
        open={Boolean(active)}
        onClose={() => vb.setSelectedBooking(null)}
        size={460}
      >
        {active && activeAddr && (
          <div>
            <DrawerSection>
              <DrawerHeaderMeta>
                <code>#{String(active.id).slice(0, 8)}</code>
                <TagsGroup>
                  {active.consolidatedReference && (
                    <Tag color="orange">{active.consolidatedReference}</Tag>
                  )}
                  <Tag color={BOOKING_STATUS_COLOR[active.status] || 'default'}>
                    {statusLabel(active.status)}
                  </Tag>
                </TagsGroup>
              </DrawerHeaderMeta>
              <MetaRow>
                {t('vendor.bookedOn')}:{' '}
                {dayjs(active.createdAt).format('DD MMM YYYY, h:mm A')}
              </MetaRow>
            </DrawerSection>

            <DrawerSection>
              <DrawerLabel>{t('vendor.serviceDetails')}</DrawerLabel>
              <DrawerValue>
                <StrongText>
                  {active.serviceName || t('vendor.serviceOrPackage')}
                </StrongText>
                {active.eventType && <MetaRow>{active.eventType}</MetaRow>}
                {active.guestCount > 0 && (
                  <MetaRow>
                    {t('vendor.guestCountLabel')}: {active.guestCount}
                  </MetaRow>
                )}
              </DrawerValue>
            </DrawerSection>

            <DrawerSection>
              <DrawerLabel>{t('vendor.eventDate')}</DrawerLabel>
              <DrawerValue>
                <StrongText>
                  {dayjs(active.eventDate).format('DD MMMM YYYY')}
                </StrongText>
                {active.eventTime && (
                  <MetaRow>
                    {t('vendor.eventTime')}: {active.eventTime}
                  </MetaRow>
                )}
              </DrawerValue>
            </DrawerSection>

            <DrawerSection>
              <DrawerLabel>{t('vendor.venueAddress')}</DrawerLabel>
              <AddressCardBox>
                {activeAddr.primaryLine ? (
                  <>
                    <StrongText>{activeAddr.primaryLine}</StrongText>
                    {activeAddr.secondaryLine && (
                      <MetaRow>{activeAddr.secondaryLine}</MetaRow>
                    )}
                    {activeAddr.recipientLine && (
                      <MetaRow>{activeAddr.recipientLine}</MetaRow>
                    )}
                  </>
                ) : (
                  <MetaRow>{t('vendor.noAddressProvided')}</MetaRow>
                )}
              </AddressCardBox>
            </DrawerSection>

            <DrawerSection>
              <DrawerLabel>{t('vendor.customerDetails')}</DrawerLabel>
              <DrawerValue>
                <StrongText>{active.customerName || 'Customer'}</StrongText>
              </DrawerValue>
              {active.customerPhone ? (
                <ContactLink href={`tel:${active.customerPhone}`}>
                  <Phone size={14} /> {active.customerPhone}
                </ContactLink>
              ) : (
                <MetaRow>{t('vendor.noCustomerPhone')}</MetaRow>
              )}
              {active.customerEmail && (
                <ContactLink href={`mailto:${active.customerEmail}`}>
                  <Mail size={14} /> {active.customerEmail}
                </ContactLink>
              )}
            </DrawerSection>

            {active.notes && (
              <DrawerSection>
                <DrawerLabel>{t('vendor.customerNotes')}</DrawerLabel>
                <DrawerValue>{active.notes}</DrawerValue>
              </DrawerSection>
            )}

            <DrawerSection>
              <DrawerLabel>{t('vendor.pricingSummary')}</DrawerLabel>
              <PricingCardBox>
                <PricingRow>
                  <span>{t('vendor.paymentStatus')}</span>
                  <Tag color={activePayMeta.color}>
                    {t(activePayMeta.labelKey)}
                  </Tag>
                </PricingRow>
                <PricingRow>
                  <span>{t('vendor.amount')}</span>
                  <StrongText>
                    ₹{Number(active.totalAmount ?? 0).toLocaleString('en-IN')}
                  </StrongText>
                </PricingRow>
                {active.advanceAmount ? (
                  <PricingRow>
                    <span>{t('vendor.advancePaid')}</span>
                    <StrongText>
                      ₹{Number(active.advanceAmount).toLocaleString('en-IN')}
                    </StrongText>
                  </PricingRow>
                ) : null}
                <PricingRowDivider>
                  <span>{t('vendor.remaining')}</span>
                  <span>
                    ₹
                    {(
                      Number(active.totalAmount ?? 0) -
                      Number(active.advanceAmount ?? 0)
                    ).toLocaleString('en-IN')}
                  </span>
                </PricingRowDivider>
              </PricingCardBox>
            </DrawerSection>

            {active.addonSelections && active.addonSelections.length > 0 && (
              <DrawerSection>
                <DrawerLabel>{t('vendor.addonsLabel')}</DrawerLabel>
                <PricingCardBox>
                  {active.addonSelections.map(addon => (
                    <PricingRow key={addon.addon_id}>
                      <span>
                        {addon.name} × {addon.quantity}
                      </span>
                      <StrongText>
                        ₹
                        {(
                          Number(addon.unit_price) * addon.quantity
                        ).toLocaleString('en-IN')}
                      </StrongText>
                    </PricingRow>
                  ))}
                </PricingCardBox>
              </DrawerSection>
            )}

            {customizationObj?.selections &&
            Array.isArray(customizationObj.selections) ? (
              <DrawerSection>
                <DrawerLabel>{t('vendor.customizationsLabel')}</DrawerLabel>
                {customizationObj.combinationName && (
                  <MetaRow>
                    Palette:{' '}
                    <StrongText>{customizationObj.combinationName}</StrongText>
                  </MetaRow>
                )}
                <SwatchGroup>
                  {customizationObj.selections.map((sel, idx) => (
                    <Tag key={`${sel.objectName}-${idx}`}>
                      {(sel.colors ?? []).map(hex => (
                        <SwatchDot key={hex} $color={hex} />
                      ))}
                      <span>
                        {' '}
                        {sel.objectName}:{' '}
                        {(sel.colorNames ?? sel.colors ?? []).join(' & ')}
                      </span>
                    </Tag>
                  ))}
                </SwatchGroup>
                {customizationObj.previewUrl && (
                  <PreviewThumb
                    src={customizationObj.previewUrl}
                    alt="Customer customization preview"
                  />
                )}
              </DrawerSection>
            ) : null}

            {active.status === 'rejected' && (
              <DrawerSection>
                <RefundNotice>
                  <StrongText>Refund status</StrongText>: ₹
                  {Number(active.advanceAmount ?? 0).toLocaleString('en-IN')}
                </RefundNotice>
              </DrawerSection>
            )}

            {active.status === 'pending_vendor_acceptance' && (
              <DrawerFooterActions>
                <Popconfirm
                  title={t('vendor.approveConfirmTitle')}
                  description={t('vendor.approveConfirmCopy', {
                    customer: active.customerName || 'the customer',
                  })}
                  okText={t('vendor.confirmApprove')}
                  cancelText={t('common.cancel')}
                  onConfirm={() => void vb.approveBooking(active.id)}
                >
                  <Button
                    type="primary"
                    loading={
                      vb.pendingActionId === active.id && vb.isAcceptPending
                    }
                    disabled={vb.isRejectPending}
                  >
                    {t('vendor.approve')}
                  </Button>
                </Popconfirm>

                <Button
                  danger
                  disabled={vb.isAcceptPending}
                  onClick={() => vb.openReject(active)}
                >
                  {t('vendor.reject')}
                </Button>
              </DrawerFooterActions>
            )}
          </div>
        )}
      </Drawer>

      <FormModal
        open={Boolean(vb.rejectTarget)}
        onClose={vb.closeReject}
        icon={AlertTriangle}
        title={t('vendor.rejectConfirmTitle')}
        subtitle={t('vendor.rejectReasonPrompt')}
        primaryLabel={t('vendor.confirmReject')}
        onPrimary={() => void vb.confirmReject()}
        primaryDanger
        primaryLoading={vb.isRejectPending}
        primaryDisabled={!vb.rejectReason.trim()}
        secondaryLabel={t('vendor.cancel')}
      >
        <PreviewCard $palette={palette}>
          <PreviewRow>
            <span>
              {vb.refundAmount > 0
                ? t('vendor.rejectRefundWarning', {
                    amount: vb.refundAmount.toLocaleString('en-IN'),
                  })
                : t('vendor.rejectNoAdvanceWarning')}
            </span>
          </PreviewRow>
          {vb.refundAmount > 0 && (
            <PreviewRow>
              <PreviewValue $strong>
                ₹{vb.refundAmount.toLocaleString('en-IN')}
              </PreviewValue>
            </PreviewRow>
          )}
        </PreviewCard>

        <Field>
          <FieldLabel>{t('vendor.rejectReasonPrompt')}</FieldLabel>
          <ModalSelectWrap>
            <Select
              size="large"
              value={vb.selectedReasonPreset}
              onChange={vb.setSelectedReasonPreset}
              options={REJECT_REASONS.map(r => ({ value: r, label: r }))}
            />
          </ModalSelectWrap>
        </Field>

        <Field>
          <FieldLabel>{t('vendor.customerNotes')}</FieldLabel>
          <Input.TextArea
            value={vb.customReasonNote}
            onChange={e => vb.setCustomReasonNote(e.target.value)}
            placeholder={t('vendor.rejectReasonPlaceholder')}
            rows={3}
          />
        </Field>
      </FormModal>
    </>
  );
}
