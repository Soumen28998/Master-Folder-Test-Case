@priceadjustment
Feature: Price Adjustment for Direct Delivery Sales Order

    Background:
        Given I navigate to the Orkla OV01 Dashboard

    @priceadjustment
    Scenario Outline: Successfully create and invoice a price adjusted sales order

        And the user click and filters the Sales order column with:
            | Field       | Value         |
            | Sales order | <Sales order> |

        Then click on Price adjustment under Invoice setion
        And  fill Reason code section with
            | Field       | Value         |
            | Reason code | <Reason code> |

    And 

        Examples:
            | Sales order   | Reason code |
            | ov05S00005194 | PRICEADJ    |