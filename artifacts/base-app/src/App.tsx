import {
  Box,
  BoxFlexDirection,
  BoxAlignItems,
  BoxJustifyContent,
  BoxBackgroundColor,
  BoxBorderColor,
  Text,
  TextVariant,
  TextColor,
  TextAlign,
  FontWeight,
  FontFamily,
  Icon,
  IconName,
  IconSize,
  IconColor,
  Button,
  ButtonVariant,
  ButtonSize,
  ButtonIcon,
  ButtonIconSize,
  ButtonIconVariant,
  TextButton,
  AvatarIcon,
  AvatarIconSeverity,
  AvatarBaseSize,
  BadgeStatus,
  BadgeStatusStatus,
  BannerAlert,
  BannerAlertSeverity,
} from "@metamask/design-system-react";

type SummaryStat = {
  label: string;
  value: string;
  delta: string;
  trendUp: boolean;
  icon: IconName;
};

const SUMMARY: SummaryStat[] = [
  {
    label: "Total earned (all time)",
    value: "$4,182.57",
    delta: "+$128.40 this month",
    trendUp: true,
    icon: IconName.MoneyBag,
  },
  {
    label: "Available to claim",
    value: "$214.09",
    delta: "Ready across 3 sources",
    trendUp: true,
    icon: IconName.Gift,
  },
  {
    label: "Projected annual yield",
    value: "$612.00",
    delta: "Based on current positions",
    trendUp: true,
    icon: IconName.TrendUp,
  },
];

type StakePosition = {
  token: string;
  network: string;
  staked: string;
  apr: string;
  earned: string;
  status: "Active" | "Unstaking";
};

const STAKES: StakePosition[] = [
  {
    token: "ETH",
    network: "Ethereum",
    staked: "12.4821 ETH",
    apr: "3.21%",
    earned: "0.4012 ETH",
    status: "Active",
  },
  {
    token: "MATIC",
    network: "Polygon",
    staked: "8,420 MATIC",
    apr: "5.84%",
    earned: "184.22 MATIC",
    status: "Active",
  },
  {
    token: "SOL",
    network: "Solana",
    staked: "62.0 SOL",
    apr: "6.92%",
    earned: "1.880 SOL",
    status: "Unstaking",
  },
];

type CardTransaction = {
  merchant: string;
  category: string;
  amount: string;
  cashback: string;
  icon: IconName;
};

const CARD_TXNS: CardTransaction[] = [
  {
    merchant: "Whole Foods Market",
    category: "Groceries",
    amount: "$84.21",
    cashback: "+$1.68",
    icon: IconName.ShoppingCart,
  },
  {
    merchant: "Shell Energy",
    category: "Fuel",
    amount: "$48.90",
    cashback: "+$0.97",
    icon: IconName.Gas,
  },
  {
    merchant: "Delta Air Lines",
    category: "Travel",
    amount: "$612.40",
    cashback: "+$18.37",
    icon: IconName.MountainFlag,
  },
  {
    merchant: "Apple Store",
    category: "Electronics",
    amount: "$199.00",
    cashback: "+$3.98",
    icon: IconName.AppleLogo,
  },
];

type RewardOffer = {
  title: string;
  description: string;
  reward: string;
  icon: IconName;
  severity: AvatarIconSeverity;
  cta: string;
};

const REWARDS: RewardOffer[] = [
  {
    title: "Refer a friend",
    description: "Earn $25 when a friend completes their first swap.",
    reward: "$25",
    icon: IconName.People,
    severity: AvatarIconSeverity.Info,
    cta: "Invite",
  },
  {
    title: "Activity streak",
    description: "Complete 4 swaps this week to unlock the bonus tier.",
    reward: "3 / 4",
    icon: IconName.Flash,
    severity: AvatarIconSeverity.Warning,
    cta: "View tasks",
  },
  {
    title: "Stake more, earn more",
    description: "Boost your APR by 0.5% when you stake an extra 1 ETH.",
    reward: "+0.5% APR",
    icon: IconName.Stake,
    severity: AvatarIconSeverity.Success,
    cta: "Boost",
  },
];

function SectionHeader({
  title,
  subtitle,
  actionLabel,
}: {
  title: string;
  subtitle?: string;
  actionLabel?: string;
}) {
  return (
    <Box
      flexDirection={BoxFlexDirection.Row}
      alignItems={BoxAlignItems.Center}
      justifyContent={BoxJustifyContent.Between}
      gap={4}
      className="w-full"
    >
      <Box flexDirection={BoxFlexDirection.Column} gap={1}>
        <Text variant={TextVariant.HeadingMd} color={TextColor.TextDefault}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant={TextVariant.BodySm} color={TextColor.TextAlternative}>
            {subtitle}
          </Text>
        ) : null}
      </Box>
      {actionLabel ? <TextButton>{actionLabel}</TextButton> : null}
    </Box>
  );
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Box
      backgroundColor={BoxBackgroundColor.BackgroundSection}
      borderColor={BoxBorderColor.BorderMuted}
      padding={6}
      gap={4}
      flexDirection={BoxFlexDirection.Column}
      className={`rounded-2xl border ${className}`}
    >
      {children}
    </Box>
  );
}

function SummaryCard({ stat }: { stat: SummaryStat }) {
  return (
    <Card className="flex-1 min-w-0">
      <Box
        flexDirection={BoxFlexDirection.Row}
        alignItems={BoxAlignItems.Center}
        justifyContent={BoxJustifyContent.Between}
      >
        <Text
          variant={TextVariant.BodySm}
          color={TextColor.TextAlternative}
          fontWeight={FontWeight.Medium}
        >
          {stat.label}
        </Text>
        <AvatarIcon
          iconName={stat.icon}
          severity={AvatarIconSeverity.Info}
          size={AvatarBaseSize.Sm}
        />
      </Box>
      <Text
        variant={TextVariant.DisplayMd}
        color={TextColor.TextDefault}
        fontFamily={FontFamily.Accent}
      >
        {stat.value}
      </Text>
      <Box
        flexDirection={BoxFlexDirection.Row}
        alignItems={BoxAlignItems.Center}
        gap={1}
      >
        <Icon
          name={stat.trendUp ? IconName.TrendUp : IconName.TrendDown}
          size={IconSize.Sm}
          color={
            stat.trendUp ? IconColor.SuccessDefault : IconColor.ErrorDefault
          }
        />
        <Text
          variant={TextVariant.BodySm}
          color={
            stat.trendUp ? TextColor.SuccessDefault : TextColor.ErrorDefault
          }
          fontWeight={FontWeight.Medium}
        >
          {stat.delta}
        </Text>
      </Box>
    </Card>
  );
}

function StakeRow({ stake }: { stake: StakePosition }) {
  return (
    <Box
      flexDirection={BoxFlexDirection.Row}
      alignItems={BoxAlignItems.Center}
      justifyContent={BoxJustifyContent.Between}
      gap={4}
      padding={4}
      backgroundColor={BoxBackgroundColor.BackgroundSubsection}
      className="rounded-xl"
    >
      <Box
        flexDirection={BoxFlexDirection.Row}
        alignItems={BoxAlignItems.Center}
        gap={3}
        className="min-w-0 flex-1"
      >
        <AvatarIcon
          iconName={IconName.Stake}
          severity={AvatarIconSeverity.Info}
          size={AvatarBaseSize.Md}
        />
        <Box
          flexDirection={BoxFlexDirection.Column}
          gap={1}
          className="min-w-0"
        >
          <Box
            flexDirection={BoxFlexDirection.Row}
            alignItems={BoxAlignItems.Center}
            gap={2}
          >
            <Text
              variant={TextVariant.BodyMd}
              color={TextColor.TextDefault}
              fontWeight={FontWeight.Medium}
            >
              {stake.token}
            </Text>
            <BadgeStatus
              status={
                stake.status === "Active"
                  ? BadgeStatusStatus.Active
                  : BadgeStatusStatus.Attention
              }
            />
            <Text
              variant={TextVariant.BodyXs}
              color={TextColor.TextAlternative}
            >
              {stake.status}
            </Text>
          </Box>
          <Text variant={TextVariant.BodySm} color={TextColor.TextAlternative}>
            {stake.network} · {stake.staked}
          </Text>
        </Box>
      </Box>
      <Box
        flexDirection={BoxFlexDirection.Column}
        alignItems={BoxAlignItems.End}
        gap={1}
        className="hidden sm:flex"
      >
        <Text
          variant={TextVariant.BodySm}
          color={TextColor.TextAlternative}
        >
          APR
        </Text>
        <Text
          variant={TextVariant.BodyMd}
          color={TextColor.SuccessDefault}
          fontWeight={FontWeight.Medium}
        >
          {stake.apr}
        </Text>
      </Box>
      <Box
        flexDirection={BoxFlexDirection.Column}
        alignItems={BoxAlignItems.End}
        gap={1}
      >
        <Text variant={TextVariant.BodySm} color={TextColor.TextAlternative}>
          Earned
        </Text>
        <Text
          variant={TextVariant.BodyMd}
          color={TextColor.TextDefault}
          fontWeight={FontWeight.Medium}
        >
          {stake.earned}
        </Text>
      </Box>
    </Box>
  );
}

function CardTxnRow({ txn }: { txn: CardTransaction }) {
  return (
    <Box
      flexDirection={BoxFlexDirection.Row}
      alignItems={BoxAlignItems.Center}
      justifyContent={BoxJustifyContent.Between}
      gap={4}
      paddingTop={3}
      paddingBottom={3}
      className="border-b border-muted last:border-b-0"
    >
      <Box
        flexDirection={BoxFlexDirection.Row}
        alignItems={BoxAlignItems.Center}
        gap={3}
        className="min-w-0 flex-1"
      >
        <AvatarIcon
          iconName={txn.icon}
          severity={AvatarIconSeverity.Neutral}
          size={AvatarBaseSize.Sm}
        />
        <Box
          flexDirection={BoxFlexDirection.Column}
          gap={0}
          className="min-w-0"
        >
          <Text
            variant={TextVariant.BodyMd}
            color={TextColor.TextDefault}
            fontWeight={FontWeight.Medium}
            ellipsis
          >
            {txn.merchant}
          </Text>
          <Text variant={TextVariant.BodyXs} color={TextColor.TextAlternative}>
            {txn.category}
          </Text>
        </Box>
      </Box>
      <Box
        flexDirection={BoxFlexDirection.Column}
        alignItems={BoxAlignItems.End}
        gap={0}
      >
        <Text variant={TextVariant.BodyMd} color={TextColor.TextDefault}>
          {txn.amount}
        </Text>
        <Text
          variant={TextVariant.BodyXs}
          color={TextColor.SuccessDefault}
          fontWeight={FontWeight.Medium}
        >
          {txn.cashback}
        </Text>
      </Box>
    </Box>
  );
}

function RewardCard({ reward }: { reward: RewardOffer }) {
  return (
    <Box
      backgroundColor={BoxBackgroundColor.BackgroundSubsection}
      padding={4}
      gap={3}
      flexDirection={BoxFlexDirection.Column}
      className="rounded-xl flex-1 min-w-0"
    >
      <Box
        flexDirection={BoxFlexDirection.Row}
        alignItems={BoxAlignItems.Center}
        justifyContent={BoxJustifyContent.Between}
      >
        <AvatarIcon
          iconName={reward.icon}
          severity={reward.severity}
          size={AvatarBaseSize.Md}
        />
        <Box
          backgroundColor={BoxBackgroundColor.BackgroundSection}
          paddingLeft={2}
          paddingRight={2}
          paddingTop={1}
          paddingBottom={1}
          className="rounded-full"
        >
          <Text
            variant={TextVariant.BodyXs}
            color={TextColor.TextDefault}
            fontWeight={FontWeight.Medium}
          >
            {reward.reward}
          </Text>
        </Box>
      </Box>
      <Box flexDirection={BoxFlexDirection.Column} gap={1}>
        <Text
          variant={TextVariant.BodyMd}
          color={TextColor.TextDefault}
          fontWeight={FontWeight.Medium}
        >
          {reward.title}
        </Text>
        <Text variant={TextVariant.BodySm} color={TextColor.TextAlternative}>
          {reward.description}
        </Text>
      </Box>
      <Box>
        <Button variant={ButtonVariant.Secondary} size={ButtonSize.Sm}>
          {reward.cta}
        </Button>
      </Box>
    </Box>
  );
}

function App() {
  const totalCashback = "$24.00";
  const cardSpend = "$944.51";

  return (
    <div className="light">
      <Box
        backgroundColor={BoxBackgroundColor.BackgroundDefault}
        className="min-h-screen w-full"
      >
        <Box
          flexDirection={BoxFlexDirection.Column}
          gap={8}
          padding={6}
          className="mx-auto w-full max-w-6xl"
        >
          {/* Top bar */}
          <Box
            flexDirection={BoxFlexDirection.Row}
            alignItems={BoxAlignItems.Center}
            justifyContent={BoxJustifyContent.Between}
            gap={4}
          >
            <Box
              flexDirection={BoxFlexDirection.Row}
              alignItems={BoxAlignItems.Center}
              gap={2}
            >
              <AvatarIcon
                iconName={IconName.MetamaskFoxOutline}
                severity={AvatarIconSeverity.Info}
                size={AvatarBaseSize.Md}
              />
              <Text
                variant={TextVariant.HeadingSm}
                color={TextColor.TextDefault}
                fontFamily={FontFamily.Accent}
              >
                Earn Hub
              </Text>
            </Box>
            <Box
              flexDirection={BoxFlexDirection.Row}
              alignItems={BoxAlignItems.Center}
              gap={2}
            >
              <ButtonIcon
                iconName={IconName.Notification}
                size={ButtonIconSize.Md}
                variant={ButtonIconVariant.Default}
                ariaLabel="Notifications"
              />
              <ButtonIcon
                iconName={IconName.Setting}
                size={ButtonIconSize.Md}
                variant={ButtonIconVariant.Default}
                ariaLabel="Settings"
              />
            </Box>
          </Box>

          {/* Hero */}
          <Box flexDirection={BoxFlexDirection.Column} gap={2}>
            <Text
              variant={TextVariant.PageHeading}
              color={TextColor.TextDefault}
              fontFamily={FontFamily.Hero}
            >
              Your earnings, in one place
            </Text>
            <Text variant={TextVariant.BodyLg} color={TextColor.TextAlternative}>
              Track staking yields, card cashback, and rewards across every
              network and program.
            </Text>
          </Box>

          {/* Claim banner */}
          <BannerAlert
            severity={BannerAlertSeverity.Success}
            title="You have $214.09 ready to claim"
            description="Claim cashback and staking rewards in a single transaction."
            actionButtonLabel="Claim all"
            actionButtonOnClick={() => {}}
          />

          {/* Summary stats */}
          <Box
            flexDirection={BoxFlexDirection.Row}
            gap={4}
            className="flex-wrap"
          >
            {SUMMARY.map((stat) => (
              <SummaryCard key={stat.label} stat={stat} />
            ))}
          </Box>

          {/* Staking section */}
          <Card>
            <SectionHeader
              title="Staking"
              subtitle="Active positions across networks"
              actionLabel="Manage staking"
            />
            <Box
              flexDirection={BoxFlexDirection.Row}
              gap={4}
              className="flex-wrap"
            >
              <Box
                backgroundColor={BoxBackgroundColor.BackgroundSubsection}
                padding={4}
                gap={1}
                flexDirection={BoxFlexDirection.Column}
                className="rounded-xl flex-1 min-w-[160px]"
              >
                <Text
                  variant={TextVariant.BodySm}
                  color={TextColor.TextAlternative}
                >
                  Total staked
                </Text>
                <Text
                  variant={TextVariant.HeadingMd}
                  color={TextColor.TextDefault}
                >
                  $18,420.18
                </Text>
              </Box>
              <Box
                backgroundColor={BoxBackgroundColor.BackgroundSubsection}
                padding={4}
                gap={1}
                flexDirection={BoxFlexDirection.Column}
                className="rounded-xl flex-1 min-w-[160px]"
              >
                <Text
                  variant={TextVariant.BodySm}
                  color={TextColor.TextAlternative}
                >
                  Average APR
                </Text>
                <Text
                  variant={TextVariant.HeadingMd}
                  color={TextColor.SuccessDefault}
                >
                  4.92%
                </Text>
              </Box>
              <Box
                backgroundColor={BoxBackgroundColor.BackgroundSubsection}
                padding={4}
                gap={1}
                flexDirection={BoxFlexDirection.Column}
                className="rounded-xl flex-1 min-w-[160px]"
              >
                <Text
                  variant={TextVariant.BodySm}
                  color={TextColor.TextAlternative}
                >
                  Rewards available
                </Text>
                <Text
                  variant={TextVariant.HeadingMd}
                  color={TextColor.TextDefault}
                >
                  $186.42
                </Text>
              </Box>
            </Box>
            <Box flexDirection={BoxFlexDirection.Column} gap={2}>
              {STAKES.map((stake) => (
                <StakeRow key={stake.token} stake={stake} />
              ))}
            </Box>
            <Box
              flexDirection={BoxFlexDirection.Row}
              gap={3}
              className="flex-wrap"
            >
              <Button variant={ButtonVariant.Primary} size={ButtonSize.Md}>
                Stake more
              </Button>
              <Button variant={ButtonVariant.Secondary} size={ButtonSize.Md}>
                Claim rewards
              </Button>
            </Box>
          </Card>

          {/* Two column: Card rewards + Rewards */}
          <Box
            flexDirection={BoxFlexDirection.Row}
            gap={6}
            className="flex-wrap lg:flex-nowrap"
          >
            <Box className="flex-1 min-w-[300px]">
              <Card>
                <SectionHeader
                  title="MetaMask Card"
                  subtitle="Cashback on every swipe"
                  actionLabel="View all"
                />
                <Box
                  backgroundColor={BoxBackgroundColor.PrimaryDefault}
                  padding={5}
                  gap={3}
                  flexDirection={BoxFlexDirection.Column}
                  className="rounded-2xl"
                >
                  <Box
                    flexDirection={BoxFlexDirection.Row}
                    alignItems={BoxAlignItems.Center}
                    justifyContent={BoxJustifyContent.Between}
                  >
                    <Text
                      variant={TextVariant.BodySm}
                      color={TextColor.PrimaryInverse}
                      fontWeight={FontWeight.Medium}
                    >
                      Cashback earned this month
                    </Text>
                    <Icon
                      name={IconName.Card}
                      size={IconSize.Md}
                      color={IconColor.PrimaryInverse}
                    />
                  </Box>
                  <Text
                    variant={TextVariant.DisplayMd}
                    color={TextColor.PrimaryInverse}
                    fontFamily={FontFamily.Accent}
                  >
                    {totalCashback}
                  </Text>
                  <Text
                    variant={TextVariant.BodySm}
                    color={TextColor.PrimaryInverse}
                  >
                    From {cardSpend} in spend · 2.5% average rate
                  </Text>
                </Box>
                <Box flexDirection={BoxFlexDirection.Column} gap={0}>
                  {CARD_TXNS.map((txn) => (
                    <CardTxnRow key={txn.merchant} txn={txn} />
                  ))}
                </Box>
              </Card>
            </Box>

            <Box className="flex-1 min-w-[300px]">
              <Card>
                <SectionHeader
                  title="Rewards & quests"
                  subtitle="Bonuses, streaks, and referrals"
                  actionLabel="See all"
                />
                <Box
                  flexDirection={BoxFlexDirection.Column}
                  gap={3}
                >
                  {REWARDS.map((reward) => (
                    <RewardCard key={reward.title} reward={reward} />
                  ))}
                </Box>
              </Card>
            </Box>
          </Box>

          {/* Footer */}
          <Box
            flexDirection={BoxFlexDirection.Row}
            alignItems={BoxAlignItems.Center}
            justifyContent={BoxJustifyContent.Center}
            paddingTop={4}
            paddingBottom={4}
          >
            <Text
              variant={TextVariant.BodyXs}
              color={TextColor.TextMuted}
              textAlign={TextAlign.Center}
            >
              Rewards rates are estimates and may vary based on network
              conditions and promotional periods.
            </Text>
          </Box>
        </Box>
      </Box>
    </div>
  );
}

export default App;
