import java.util.Arrays;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");

        String name="Mohammed Shahin ALi";
        int age=26;
        String city="chennai";
        System.out.println("Name: "+name+"\n"+"Age: "+age+"\n"+"City: "+city);

        int num1=10;
        int num2=20;
        System.out.println("\nAdd Number: "+num1+"+"+num2+ "="+(num1+num2));

        System.out.println("\nMultiplication of Two Number");
        int arrNumber[]={5,7,4,32,69,3};
        System.out.println(Arrays.toString(arrNumber));
        for (int i=0;i< arrNumber.length;i++){
            if (arrNumber[i]%2==0){
                System.out.println(arrNumber[i]);
            }
        }

        System.out.println("\nfind the positive and negative number");
        int[] pos_neg ={2,8,-4,7,-9,-2};

        int[] positive=new int[pos_neg.length];
        int[] negative=new int[pos_neg.length];

        int p=0;
        int n=0;
        for (int i = 0; i< pos_neg.length; i++){
            if(pos_neg[i]>0){
                positive[p]= pos_neg[i];
                p++;
            } else if (pos_neg[i]<0) {
                negative[n]= pos_neg[i];
                n++;
            }
        }
        System.out.println("Positive number: "+ Arrays.toString(Arrays.copyOf(positive,p)));
        System.out.println("Negative number: "+ Arrays.toString(Arrays.copyOf(negative,n)));


        System.out.println("\ncheck odd or even");
        int odd_even[]={8,5,7,9,2,9,1,4,6};
        int odd[]=new int[odd_even.length];
        int even[]=new int[odd_even.length];
        int o=0;
        int e=0;
        for (int i=0; i<odd_even.length;i++){
            if(odd_even[i]%2==0){
                even[e]=odd_even[i];
                e++;
            } else if (odd_even[i]%2==1) {
                odd[o]=odd_even[i];
                o++;
            }
        }
        System.out.println("even Number: "+Arrays.toString(Arrays.copyOf(even,e)));
        System.out.println("odd number: "+Arrays.toString(Arrays.copyOf(odd,o)));

    }
}