import {
  reactExtension,
  InlineLayout,
  BlockStack,
  TextBlock,
  BlockSpacer,
  Image,
  useApi,
  Style,
  useTranslate
} from "@shopify/ui-extensions-react/checkout";

// 1. Choose an extension target
export default reactExtension("purchase.checkout.block.render", () => (
  <Extension />
));

function Extension() {
  const translate = useTranslate();
  const { extension } = useApi();

  // 3. Render a UI
  return (
    <BlockStack padding={"tight"}>
      
      <BlockStack >
        <InlineLayout>

          {/* mobile components */}
          <BlockStack inlineAlignment="center" display={
              Style.default('auto')
              .when({viewportInlineSize: {min: 'small'}}, 'none')
            }
          >
            <Image source="https://cdn.shopify.com/s/files/1/0661/5963/files/ship.svg?v=1758819757"/>
            <TextBlock inlineAlignment="center">
              Free 
                <BlockSpacer spacing="none"/>
              Shipping
            </TextBlock>
          </BlockStack>

          <BlockStack inlineAlignment="center" display={
              Style.default('auto')
              .when({viewportInlineSize: {min: 'small'}}, 'none')
            }>
            <Image source="https://cdn.shopify.com/s/files/1/0661/5963/files/last.svg?v=1758820436"/>
            <TextBlock inlineAlignment="center">
              Crafted 
                <BlockSpacer spacing="none"/>
              to Last
            </TextBlock>
           </BlockStack>

          <BlockStack inlineAlignment="center" display={
              Style.default('auto')
              .when({viewportInlineSize: {min: 'small'}}, 'none')
            }>
            <Image source="https://cdn.shopify.com/s/files/1/0661/5963/files/secure.svg?v=1758820436"/>
            <TextBlock inlineAlignment="center">
                Secure 
                  <BlockSpacer spacing="none"/>
                Checkout
              </TextBlock>
          </BlockStack>

          {/* desktop components */}
          <BlockStack inlineAlignment="center" display={
              Style.default('none')
              .when({viewportInlineSize: {min: 'small'}}, 'auto')
            }
          >
            <Image source="https://cdn.shopify.com/s/files/1/0661/5963/files/ship.svg?v=1758819757"/>
            <TextBlock inlineAlignment="center">
              Free Shipping
            </TextBlock>
          </BlockStack>

          <BlockStack inlineAlignment="center" display={
              Style.default('none')
              .when({viewportInlineSize: {min: 'small'}}, 'auto')
            }>
            <Image source="https://cdn.shopify.com/s/files/1/0661/5963/files/last.svg?v=1758820436"/>
            <TextBlock inlineAlignment="center">
              Crafted to Last
            </TextBlock>
           </BlockStack>

          <BlockStack inlineAlignment="center" display={
              Style.default('none')
              .when({viewportInlineSize: {min: 'small'}}, 'auto')
            }>
            <Image source="https://cdn.shopify.com/s/files/1/0661/5963/files/secure.svg?v=1758820436"/>
            <TextBlock inlineAlignment="center">
                Secure Checkout
              </TextBlock>
          </BlockStack>

        </InlineLayout>
      </BlockStack>
      
      <BlockStack cornerRadius="base" border="base" padding="base" background="subdued">
        <Image 
          source="https://cdn.shopify.com/s/files/1/0661/5963/files/5_star.svg?v=1758778481" 
          accessibilityDescription="Review Stars"
          aspectRatio={18/1}

        />
        <TextBlock>{translate("customerReview")}</TextBlock>
        <TextBlock emphasis="bold">Alanna C</TextBlock>
      </BlockStack>

    </BlockStack>
  );

}