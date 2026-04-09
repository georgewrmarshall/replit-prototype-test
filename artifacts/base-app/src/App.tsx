import {
  Box,
  BoxFlexDirection,
  BoxAlignItems,
  BoxJustifyContent,
  BoxBackgroundColor,
  Text,
  TextVariant,
  TextColor,
  TextAlign,
  Icon,
  IconName,
  IconSize,
  IconColor,
} from "@metamask/design-system-react";

function App() {
  return (
    <div className="light">
      <Box
        flexDirection={BoxFlexDirection.Column}
        alignItems={BoxAlignItems.Center}
        justifyContent={BoxJustifyContent.Center}
        backgroundColor={BoxBackgroundColor.BackgroundDefault}
        className="min-h-screen"
      >
        <Box
          flexDirection={BoxFlexDirection.Column}
          alignItems={BoxAlignItems.Center}
          gap={6}
        >
          <Icon
            name={IconName.Loading}
            size={IconSize.Xl}
            color={IconColor.PrimaryDefault}
            className="animate-spin"
          />

          <img
            src={`${import.meta.env.BASE_URL}replit-logo.svg`}
            alt="Replit Logo"
            style={{ width: 300 }}
          />

          <Text
            variant={TextVariant.HeadingMd}
            color={TextColor.TextDefault}
            textAlign={TextAlign.Center}
          >
            Replit agent working
          </Text>
        </Box>
      </Box>
    </div>
  );
}

export default App;
