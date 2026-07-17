@salesorder14
Feature: Create Stock Sales Order

   As a Sales User
   I want to create and process a stock sales order
   So that the order can be confirmed, picked, and posted successfully

    Background:
       Given I navigate to the Orkla USMF dashboard

    Scenario Outline: Create and Process Stock Sales Order

        When I open the Sales Order page
        And I create a new sales order with:
           | Field                  | Value                    |
           | Customer account       | <CustomerAccount>        |
           | Site                   | <Site>                   |
           | Warehouse              | <Warehouse>              |
           | Customer requisition   | <Customer requisition>   |
           | Requested receipt date | <Requested receipt date> |
           | Requested ship date    | <Requested ship date>    |
           | Sales agreement ID    | <Sales agreement ID> |

        And I add a sales order line with:
            | Field            | Value        |
            | Item number      | <ItemNumber> |
            | Ordered quantity | <Quantity>   |
            | Unit price       | <Unit price> |

        And I save the sales order
        And I click on Update line and Remove Link

        Examples:
          | CustomerAccount | Site | Warehouse | Customer requisition     | Requested receipt date | Requested ship date |Sales agreement ID | ItemNumber   | Quantity | Unit price | Confirmed ship date | Confirmed receipt date | Print |
         | C0263                     | LE   | LE              | Test Sales agreement     | 11/20/2024                  | 11/18/2024               |OV01-000049         | UKREL00018 | 1000     | 10         | 11/20/2024          | 11/20/2024             | After |